// UI strings for the bilingual homepage, chosen by <html lang> (en at /, zh at /zh/).
var I18N = {
    en: { hideMap: '✕ Hide visitor map', showMap: '🌍 Where are my visitors?', loadingGlobe: 'Loading globe…',
          showMore: 'Show more', showLess: 'Show less', loading: 'Loading', image: 'Image', gif: 'GIF',
          visits: function (n) { return n + (n === 1 ? ' visit' : ' visits'); },
          places: function (n) { return n + (n === 1 ? ' place' : ' places'); } },
    zh: { hideMap: '✕ 收起访客地图', showMap: '🌍 访客都来自哪里？', loadingGlobe: '正在加载地球…',
          showMore: '显示更多', showLess: '收起', loading: '加载中', image: '图片', gif: '动图',
          visits: function (n) { return n + ' 次访问'; },
          places: function (n) { return n + ' 个地点'; } }
};
var L = I18N[(document.documentElement.lang || 'en').slice(0, 2)] || I18N.en;

// Visits are recorded by the inline script in _includes/visit-ping.html,
// which runs at the very top of <head> before any CSS or JS loads.

$(document).ready(function() {
    setupPublicationFilters();
    setupVideoToggles();
    setupListToggles();
    setupRobotTabs();
    setupPreprintToggle();
    setupSiteVisits();
    setupVisitorGlobe();
    setupOwnerPanel();
    window.addEventListener('hashchange', setupOwnerPanel);
});

// Busuanzi total-visits counter. Busuanzi only reports its own raw count
// (which started at ~0 when it was added); we add a fixed base so the
// displayed total continues from the visitor count the site already had.
// Busuanzi's collector is reachable from mainland China, so this number
// tends to be more complete there than the Cloudflare-based globe total.
function setupSiteVisits() {
    var out = document.getElementById('site-visits');
    var src = document.getElementById('busuanzi_value_site_pv');
    if (!out || !src) return;
    var base = 1369; // historical baseline (visitor total when busuanzi was added)
    var done = false, tries = 0;
    var iv = setInterval(function () {
        var raw = (src.textContent || '').replace(/[^0-9]/g, '');
        if (raw !== '') {
            done = true;
            clearInterval(iv);
            out.textContent = (base + parseInt(raw, 10)).toLocaleString();
        } else if (++tries > 40) {           // ~10s: busuanzi didn't load
            clearInterval(iv);
            if (!done) out.textContent = base.toLocaleString();
        }
    }, 250);
}

// Owner-only visitor log. Hidden from the public: only activates when you
// visit the site with the #owner hash. Prompts for the Worker key, then
// shows the private detail log inline on the page (not a modal).
function setupOwnerPanel() {
    var url = window.VISITOR_WORKER_URL;
    if (!url) return;
    if ((location.hash || '').toLowerCase() !== '#owner') return;
    if (document.getElementById('owner-panel')) return;

    var key = '';
    try { key = sessionStorage.getItem('mv_key') || ''; } catch (e) {}
    if (!key) key = window.prompt('Owner key:') || '';
    if (!key) return;
    fetchOwnerLog(key);
}

function fetchOwnerLog(key) {
    var url = window.VISITOR_WORKER_URL;
    fetch(url.replace(/\/$/, '') + '/log?key=' + encodeURIComponent(key), { mode: 'cors' })
        .then(function (r) {
            if (r.status === 401) {
                try { sessionStorage.removeItem('mv_key'); } catch (e) {}
                alert('Wrong owner key.');
                return null;
            }
            return r.ok ? r.json() : null;
        })
        .then(function (log) {
            if (!log) return;
            try { sessionStorage.setItem('mv_key', key); } catch (e) {}
            // The owner's own CV downloads in this browser are not counted
            // (see the download counter in _includes/visit-ping.html).
            try { localStorage.setItem('mv_owner', '1'); } catch (e) {}
            renderOwnerLog(log, key);
            fetchDownloads(key);
        })
        .catch(function () {});
}

function ownerEsc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
}

function ownerTime(ts) {
    return (ts || '').replace('T', ' ').replace(/\..*$/, '').replace('Z', ' UTC');
}

// Download counts (CV etc.) as a card above the visitor log. A Worker that
// predates the /downloads endpoint answers 404, which shows a short note.
function fetchDownloads(key) {
    var url = window.VISITOR_WORKER_URL;
    fetch(url.replace(/\/$/, '') + '/downloads?key=' + encodeURIComponent(key), { mode: 'cors' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(renderDownloads, function () { renderDownloads(null); });
}

function renderDownloads(d) {
    var sec = document.getElementById('owner-panel');
    if (!sec) return;
    var card = document.createElement('div');
    card.className = 'owner-card owner-downloads';
    if (!d || !d.totals) {
        card.innerHTML = '<div class="owner-head"><b>Downloads</b> ' +
            '<span>Counter unavailable: the Worker code in Cloudflare needs updating.</span></div>';
    } else {
        var total = 0;
        var chips = d.totals.map(function (t) {
            total += t.n;
            return '<span class="owner-chip">' + ownerEsc(t.file) + '<b>' + t.n + '</b></span>';
        }).join('');
        var rows = (d.recent || []).map(function (e) {
            var place = [e.city, e.region, e.country].filter(Boolean).join(', ');
            return '<tr><td>' + ownerTime(e.ts) + '</td><td>' + ownerEsc(e.file) + '</td><td>' +
                ownerEsc(e.page || '—') + '</td><td>' + ownerEsc(place || '—') + '</td><td>' +
                ownerEsc(e.ref || '—') + '</td><td>' + ownerBrowser(e.ua) + '</td></tr>';
        }).join('');
        card.innerHTML =
            '<div class="owner-head"><b>Downloads</b> <span>(' + total + ' in total)</span></div>' +
            '<div class="owner-chips">' + (chips || '<span>No downloads yet.</span>') + '</div>' +
            (rows ? '<div class="owner-table-wrap is-short"><table class="owner-table"><thead><tr>' +
                '<th>Time (UTC)</th><th>File</th><th>Page</th><th>Location</th><th>From</th><th>Browser</th>' +
                '</tr></thead><tbody>' + rows + '</tbody></table></div>' : '');
    }
    var box = sec.querySelector('.container');
    box.insertBefore(card, box.firstChild);
}

function ownerBrowser(ua) {
    ua = ua || '';
    if (/Edg\//.test(ua)) return 'Edge';
    if (/OPR\/|Opera/.test(ua)) return 'Opera';
    if (/Chrome\//.test(ua)) return 'Chrome';
    if (/Firefox\//.test(ua)) return 'Firefox';
    if (/Safari\//.test(ua)) return 'Safari';
    return 'Other';
}

function renderOwnerLog(log, key) {
    var old = document.getElementById('owner-panel');
    if (old) old.remove();

    var esc = ownerEsc;
    var rows = log.map(function (e) {
        var t = ownerTime(e.ts);
        var place = [e.city, e.region, e.country].filter(Boolean).join(', ');
        var ref = e.ref ? e.ref.replace(/^https?:\/\//, '') : '—';
        // net = "IPv4|IPv6 · ISP · how the location was found" (no IP is stored)
        return '<tr><td>' + t + '</td><td>' + esc(place || '—') + '</td><td>' + esc(ref) +
            '</td><td>' + ownerBrowser(e.ua) + '</td><td class="owner-net">' + esc(e.net || '—') + '</td></tr>';
    }).join('');

    var sec = document.createElement('section');
    sec.id = 'owner-panel';
    sec.className = 'owner-panel';
    sec.innerHTML =
        '<div class="container is-max-desktop"><div class="owner-card">' +
        '<div class="owner-head"><b>Visitor log</b> <span>(' + log.length + ' most recent)</span>' +
        '<button class="owner-refresh" type="button">Refresh</button>' +
        '<button class="owner-close" type="button">Close</button></div>' +
        '<div class="owner-table-wrap"><table class="owner-table"><thead><tr>' +
        '<th>Time (UTC)</th><th>Location</th><th>From</th><th>Browser</th><th>Network</th>' +
        '</tr></thead><tbody>' + (rows || '<tr><td colspan="5">No records yet.</td></tr>') +
        '</tbody></table></div></div></div>';

    var nav = document.querySelector('.site-nav');
    if (nav && nav.parentNode) nav.parentNode.insertBefore(sec, nav.nextSibling);
    else document.body.insertBefore(sec, document.body.firstChild);
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });

    sec.querySelector('.owner-close').addEventListener('click', function () {
        sec.remove();
        if (location.hash) history.replaceState(null, '', location.pathname);
    });
    sec.querySelector('.owner-refresh').addEventListener('click', function () {
        fetchOwnerLog(key);
    });
}

// "Where are my visitors?" — a 3D globe that lazy-loads globe.gl and the
// aggregated visitor points. On the homepage it's collapsed behind a button
// and a tap navigates to the full /visitors.html page; on that page (body
// data-globe-page="1") it auto-opens and shows the full analytics.
function setupVisitorGlobe() {
    var url = window.VISITOR_WORKER_URL;
    var btn = document.getElementById('globe-toggle');
    var box = document.getElementById('globe-box');
    var stats = document.getElementById('globe-stats');
    if (!url || !box) return;
    var isGlobePage = document.body.getAttribute('data-globe-page') === '1';
    var loaded = false, world = null;

    function sizeGlobe() {
        if (world) { world.width(box.clientWidth).height(box.clientHeight); }
    }

    function addTapNav() {
        // Tap (not a rotate-drag) navigates to the full analytics page.
        box.style.cursor = 'pointer';
        box.title = 'View full visitor analytics';
        var dn = null;
        box.addEventListener('pointerdown', function (e) { dn = { x: e.clientX, y: e.clientY, t: Date.now() }; });
        box.addEventListener('pointerup', function (e) {
            if (!dn) return;
            var moved = Math.abs(e.clientX - dn.x) + Math.abs(e.clientY - dn.y);
            var quick = Date.now() - dn.t < 400;
            dn = null;
            if (moved < 6 && quick) window.location.href = '/visitors.html';
        });
    }

    function openGlobe() {
        box.hidden = false;
        if (stats) stats.hidden = false;
        if (btn) { btn.setAttribute('aria-expanded', 'true'); btn.textContent = L.hideMap; }
        if (loaded) { sizeGlobe(); return; }
        loaded = true;
        box.innerHTML = '<p class="globe-loading">' + L.loadingGlobe + '</p>';

        loadScript('/js/globe.gl.min.js', function () {
            box.innerHTML = '';
            // Vendor-only, no external CDN/texture (works in mainland China):
            // a flat light-blue sphere with dotted continents (hex polygons),
            // graticules and atmosphere — plus our own city-level visitor dots.
            fetch('/data/countries.geojson')
                .then(function (r) { return r.ok ? r.json() : { features: [] }; })
                .catch(function () { return { features: [] }; })
                .then(function (countries) {
                    world = Globe()(box)
                        .backgroundColor('rgba(0,0,0,0)')
                        .globeImageUrl(null)
                        .showGraticules(true)
                        .showAtmosphere(true)
                        .atmosphereAltitude(0.2)
                        .hexPolygonsData((countries && countries.features) || [])
                        .hexPolygonResolution(3)
                        .hexPolygonMargin(0.32)
                        .hexPolygonUseDots(true)
                        .pointAltitude(0.01)
                        .pointColor(function () { return '#ff4d4f'; })
                        .pointRadius(function (d) { return Math.min(0.35 + Math.log(d.count + 1) * 0.28, 1.6); })
                        .pointLabel(function (d) { return (d.city ? d.city + ', ' : '') + (d.country || '') + ' — ' + L.visits(d.count); });

                    // Light theme: a pale-blue sphere with navy dots; dark
                    // theme: a deep-navy sphere with soft-blue dots.
                    var m = world.globeMaterial();
                    m.shininess = 6;
                    function themeGlobe() {
                        var dark = document.documentElement.getAttribute('data-theme') === 'dark';
                        world.atmosphereColor(dark ? '#3b78b8' : '#acd6ef')
                             .hexPolygonColor(function () { return dark ? 'rgba(143,180,230,0.85)' : 'rgba(38,88,148,0.8)'; });
                        m.color.set(dark ? '#16263d' : '#cfe7f5');
                        m.emissive.set(dark ? '#1e3a5f' : '#2e6bb0');
                        m.emissiveIntensity = dark ? 0.35 : 0.10;
                    }
                    themeGlobe();
                    document.addEventListener('themechange', themeGlobe);

                    sizeGlobe();
                    var c = world.controls();
                    c.autoRotate = true;
                    c.autoRotateSpeed = 0.7;
                    c.enableZoom = false;
                    window.addEventListener('resize', sizeGlobe);
                    if (!isGlobePage) addTapNav();

                    var base = url.replace(/\/$/, '');
                    Promise.all([
                        fetch(base + '/points', { mode: 'cors' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
                        fetch(base + '/stats', { mode: 'cors' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
                    ]).then(function (res) {
                        var pts = res[0] || [];
                        var agg = res[1];
                        world.pointsData(pts.map(function (p) {
                            return { lat: p.lat, lng: p.lon, count: p.count, city: p.city, country: p.country };
                        }));
                        renderPublicStats(agg, pts, stats);
                    });
                });
        });
    }

    if (btn) {
        btn.addEventListener('click', function () {
            if (!box.hidden) {
                box.hidden = true;
                if (stats) stats.hidden = true;
                btn.setAttribute('aria-expanded', 'false');
                btn.textContent = L.showMap;
                return;
            }
            openGlobe();
        });
    }

    // Full analytics page: open immediately, hide the toggle button.
    if (isGlobePage) {
        if (btn) btn.style.display = 'none';
        openGlobe();
    }
}

function loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = cb;
    s.onerror = function () {
        var box = document.getElementById('globe-box');
        if (box) box.innerHTML = '<p class="globe-loading">Could not load the globe library.</p>';
    };
    document.body.appendChild(s);
}

// Public visitor analytics shown under the globe: total, top countries,
// top referrers, browser split. All aggregate (no PII).
function vstatTop(obj, n) {
    obj = obj || {};
    return Object.keys(obj).map(function (k) { return [k, obj[k]]; })
        .sort(function (a, b) { return b[1] - a[1]; }).slice(0, n);
}

function vstatFlag(cc) {
    if (!cc || cc.length !== 2) return '';
    return String.fromCodePoint.apply(null, cc.toUpperCase().split('').map(function (c) {
        return 127397 + c.charCodeAt(0);
    }));
}

function vstatCol(title, rows, isCountry) {
    var items = rows.map(function (r) {
        var label = isCountry ? (vstatFlag(r[0]) + ' ' + r[0]) : r[0];
        return '<li><span>' + label + '</span><b>' + r[1] + '</b></li>';
    }).join('') || '<li class="vstat-empty">—</li>';
    return '<div class="vstat-col"><h4>' + title + '</h4><ul>' + items + '</ul></div>';
}

function renderPublicStats(agg, pts, stats) {
    if (!stats) return;
    // Total + country breakdown come from `points`, which holds the FULL
    // history (each city bucket keeps its cumulative count). Referrers and
    // browsers come from `agg`, which only accrues after the Worker upgrade.
    var totalVisits = pts.reduce(function (a, p) { return a + (p.count || 0); }, 0);
    var places = pts.length;
    var byCountry = {};
    pts.forEach(function (p) {
        if (p.country) byCountry[p.country] = (byCountry[p.country] || 0) + (p.count || 0);
    });

    var html = '<div class="vstat-summary">' + L.visits(totalVisits) + ' &middot; ' + L.places(places) + '</div>';
    // The detailed breakdown only shows on the dedicated /visitors.html page;
    // the homepage keeps just the one-line summary under the globe.
    if (document.body.getAttribute('data-globe-page') === '1') {
        html += '<div class="vstat-cols">' +
            vstatCol('Countries', vstatTop(byCountry, Infinity), true) +
            vstatCol('Top sources', vstatTop(agg && agg.refs, 5), false) +
            vstatCol('Browsers', vstatTop(agg && agg.browsers, 5), false) +
            '</div>';
    }
    stats.innerHTML = html;
}

// Expand/collapse Preprint entries beyond the first two.
function setupPreprintToggle() {
    var btn = document.querySelector('.preprint-toggle');
    var extra = document.querySelector('.preprint-extra');
    if (!btn || !extra) return;
    btn.addEventListener('click', function() {
        var expanded = extra.classList.toggle('is-expanded');
        btn.textContent = expanded ? L.showLess : L.showMore;
        btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
}

// Expand/collapse long lists: News beyond the first 10, Talks beyond the latest 3.
// Research Robots tabs: show one robot group (manip / legged / aerial) or all.
function setupRobotTabs() {
    var tabs = document.querySelectorAll('.rb-tab');
    if (!tabs.length) return;
    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            var g = tab.getAttribute('data-group');
            tabs.forEach(function(t) {
                var on = t === tab;
                t.classList.toggle('is-active', on);
                t.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            document.querySelectorAll('.rb-card').forEach(function(card) {
                var cg = card.getAttribute('data-group');
                card.hidden = !(g === 'all' || (cg === g && cg !== 'all'));
            });
        });
    });
}

function setupListToggles() {
    [['.news-toggle', '.news-list'], ['.talks-toggle', '.talks-section .timeline']].forEach(function (pair) {
        var btn = document.querySelector(pair[0]);
        var list = document.querySelector(pair[1]);
        if (!btn || !list) return;
        btn.addEventListener('click', function() {
            var expanded = list.classList.toggle('is-expanded');
            btn.textContent = expanded ? L.showLess : L.showMore;
            btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        });
    });
}

// Click-to-play preview videos. Each cell with a clip shows a "▶ Video"
// button; the mp4 is only fetched when the user actually clicks it, so we
// never download videos the visitor doesn't ask for. Click again to swap
// back to the still image. Two-clip entries (data-src2) loop across both.
function setupVideoToggles() {
    document.querySelectorAll('.media-toggle').forEach(function(btn) {
        // The button now lives in the badge row, a sibling of the image
        // cell — walk up to the shared column to find the video/img.
        var column = btn.closest('.column');
        var cell = column ? column.querySelector('.publication-mediacell') : null;
        if (!cell) return;
        var video = cell.querySelector('video');
        var img = cell.querySelector('img');
        if (!video || !img) return;

        var label = btn.querySelector('.media-toggle-label');
        var icon = btn.querySelector('i');

        function setButton(state) {
            // state: 'play' (show video), 'loading', or 'image' (show still)
            if (state === 'loading') {
                icon.className = 'fas fa-spinner fa-spin';
                if (label) label.textContent = L.loading;
            } else if (state === 'playing') {
                icon.className = 'fas fa-image';
                if (label) label.textContent = L.image;
            } else {
                icon.className = 'fas fa-play';
                if (label) label.textContent = L.gif;
            }
        }

        // Reveal the (already-playing) video and hide the still image.
        function revealVideo() {
            video.style.display = 'inline-block';
            img.style.display = 'none';
            cell.classList.add('is-playing');
            setButton('playing');
        }

        function showImage() {
            video.pause();
            video.style.display = 'none';
            img.style.display = '';
            cell.classList.remove('is-playing');
            setButton('play');
        }

        // Chain two clips: src1 ends -> src2 -> src1 -> ... infinite loop.
        // Single-clip videos use the native `loop` attribute, no `ended`.
        video.addEventListener('ended', function() {
            if (!video.dataset.src2) return;
            var playingSecond = video.dataset.playingSecond === '1';
            video.src = playingSecond ? video.dataset.src : video.dataset.src2;
            video.dataset.playingSecond = playingSecond ? '0' : '1';
            var p = video.play();
            if (p && typeof p.catch === 'function') p.catch(function() {});
        });

        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            // Already playing -> toggle back to the image.
            if (cell.classList.contains('is-playing')) {
                showImage();
                return;
            }

            setButton('loading');

            // Lazily assign the source on first use. With preload="none",
            // merely setting src does NOT start a download — only play()
            // (or load()) does — so we drive everything off play() below.
            if (video.dataset.src && !video.getAttribute('src')) {
                video.preload = 'auto';
                video.dataset.playingSecond = '0';
                video.src = video.dataset.src;
            }

            // Reveal the moment playback actually begins (first frame is
            // on screen), so there's no white flash and no stuck spinner.
            var onPlaying = function() {
                video.removeEventListener('playing', onPlaying);
                revealVideo();
            };
            video.addEventListener('playing', onPlaying);

            // This click is a user gesture and the video is muted, so
            // play() is allowed and will kick off loading + playback.
            var p = video.play();
            if (p && typeof p.catch === 'function') {
                p.catch(function() {
                    video.removeEventListener('playing', onPlaying);
                    setButton('play');
                });
            }
        });
    });
}

// Publication sidebar filters. Each button carries a data-filter of
// "featured", "topic:<key>" (e.g. topic:VLA), "venue:<abbr>" (e.g.
// venue:NeurIPS) or "year:<yyyy>". Purely client-side: show/hide
// .publication-block by its is-featured class or its data-topics (space
// separated) / data-venue / data-year attributes. Defaults to Featured.
function setupPublicationFilters() {
    var buttons = document.querySelectorAll('.pub-filter');
    if (!buttons.length) return;
    var empty = document.querySelector('.pub-empty');
    // The page ships with CSS that already shows only Featured papers (so the
    // hidden papers' images are never downloaded before this script runs);
    // hand control over to the inline filtering below.
    var list = document.querySelector('.pub-list');
    if (list) list.classList.remove('is-default-featured');

    function applyFilter(filter) {
        var sep = filter.indexOf(':');
        var kind = sep === -1 ? filter : filter.slice(0, sep);
        var val = sep === -1 ? '' : filter.slice(sep + 1);
        var anyVisible = false;
        document.querySelectorAll('.publication-block').forEach(function(block) {
            var show = (kind === 'featured') ? block.classList.contains('is-featured')
                : (kind === 'topic') ? (' ' + (block.getAttribute('data-topics') || '') + ' ').indexOf(' ' + val + ' ') !== -1
                : (kind === 'venue') ? block.getAttribute('data-venue') === val
                : (kind === 'year') ? block.getAttribute('data-year') === val
                : true;
            block.style.display = show ? '' : 'none';
            if (show) anyVisible = true;
        });
        if (empty) empty.hidden = anyVisible;
    }

    buttons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            buttons.forEach(function(b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
            applyFilter(btn.dataset.filter);
        });
    });

    // Default view: the Featured list.
    applyFilter('featured');

    // Links to a paper (#pub-<id>, from the robot cards or the roadmap) may
    // point at one the current filter hides; switch to its year first so the
    // jump lands, then briefly highlight it.
    document.addEventListener('click', function(e) {
        var a = e.target.closest ? e.target.closest('a[href^="#pub-"]') : null;
        if (!a) return;
        var block = document.getElementById(a.getAttribute('href').slice(1));
        if (!block) return;
        e.preventDefault();
        if (block.style.display === 'none') {
            var yearBtn = document.querySelector('.pub-filter[data-filter="year:' + block.getAttribute('data-year') + '"]');
            if (yearBtn) yearBtn.click(); else applyFilter('all');
        }
        block.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
        block.classList.remove('pub-flash');
        void block.offsetWidth;
        block.classList.add('pub-flash');
    });
}
