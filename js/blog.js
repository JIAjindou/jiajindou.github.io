// Blog pages (_layouts/post.html, _layouts/blog.html):
// - counts one read per post per tab session at the Worker (/mv/view) and
//   shows the total; the owner's browser (localStorage mv_owner) only reads;
// - fills the view counts on the index (/mv/views);
// - plays a post's videos only while they are on screen;
// - copies BibTeX blocks.
// Posts with views_base show that number even if the Worker does not answer;
// others stay hidden until it does.
(function () {
  var api = window.VISITOR_WORKER_URL;

  function fmt(n) {
    return Number(n).toLocaleString(document.documentElement.lang || 'en');
  }

  function show(el, n) {
    if (!el || typeof n !== 'number') return;
    var b = el.querySelector('b');
    if (b) b.textContent = fmt(n);
    el.hidden = false;
  }

  // Views a post already had elsewhere (front matter views_base, e.g. on
  // RedNote); the page shows base + reads counted here.
  function base(el) {
    return parseInt(el.getAttribute('data-base'), 10) || 0;
  }

  function get(url, opts) {
    return fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  // ── Post page: count this read, then show the total ──────────────────
  var postViews = document.querySelector('.post-views');
  if (api && postViews) {
    var slug = postViews.getAttribute('data-slug');
    var key = 'mv_view:' + slug;
    var counted = false, owner = false;
    try { counted = !!sessionStorage.getItem(key); } catch (e) {}
    try { owner = !!localStorage.getItem('mv_owner'); } catch (e) {}
    var post = !counted && !owner;
    var b0 = base(postViews);
    if (b0) show(postViews, b0);
    get(api + '/view?p=' + encodeURIComponent(slug), { method: post ? 'POST' : 'GET' })
      .then(function (d) {
        if (post) { try { sessionStorage.setItem(key, '1'); } catch (e) {} }
        show(postViews, b0 + (d.n || 0));
      })
      .catch(function () {});
  }

  // ── Index: one request for every post's count ────────────────────────
  var items = document.querySelectorAll('.blog-item-views');
  if (items.length) {
    Array.prototype.forEach.call(items, function (el) { if (base(el)) show(el, base(el)); });
  }
  if (api && items.length) {
    get(api + '/views').then(function (d) {
      Array.prototype.forEach.call(items, function (el) {
        var n = base(el) + (d[el.getAttribute('data-slug')] || 0);
        if (n) show(el, n);
      });
    }).catch(function () {});
  }

  // ── Videos: play while visible, pause off screen ─────────────────────
  var vids = document.querySelectorAll('.post-body video[data-autoplay]');
  if (vids.length) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    vids.forEach(function (v) {
      v.muted = true;
      v.setAttribute('playsinline', '');
      if (reduce) v.setAttribute('controls', '');
    });
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) {
            if (v.preload === 'none') v.preload = 'auto';
            var p = v.play();
            if (p && p.catch) p.catch(function () { v.setAttribute('controls', ''); });
          } else {
            v.pause();
          }
        });
      }, { threshold: 0.35 });
      vids.forEach(function (v) { io.observe(v); });
    } else if (!reduce) {
      vids.forEach(function (v) { v.preload = 'auto'; v.autoplay = true; v.play && v.play().catch(function () {}); });
    }
  }

  // ── Copy BibTeX ──────────────────────────────────────────────────────
  document.querySelectorAll('.post-cite-copy').forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var pre = btn.parentNode.querySelector('pre');
      var text = pre ? pre.textContent : '';
      function done() {
        btn.textContent = btn.getAttribute('data-done') || 'Copied';
        btn.classList.add('is-done');
        setTimeout(function () { btn.textContent = label; btn.classList.remove('is-done'); }, 1600);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
