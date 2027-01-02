---
title: "After Skydive: The Future of Embodied AI"
date: 2026-12-20 15:54:00 +0800
updated: 2026-12-22
description: "We let Skydive drive real robots with zero training. Here is what we saw, and the problems I think are still worth working on."
image: /blog/assets/after-skydive/real-cups.webp
released: 2026-12-31
origin:
  url: "https://www.xiaohongshu.com/user/profile/627630ff0000000021029888/6b2789bf0000000004018029?xsec_token=ABlpSqoE_6Gg4vATjc5cIJNcE0o6hL8melg8Icmr3ECSU=&xsec_source=pc_user"
  date: 2026-12-20
  views: 9334   # RedNote views when the post moved here
related_bib:
  - label: "If you find this post useful, please cite our SuperServo technical report first:"
    bib: |
      @misc{jia2026superservo,
        title         = {{SuperServo}: How Can Precise System 0 Empower System 2 for Robotics?},
        author        = {Jia, Jindou and An, Tuo and Zuo, Kuangji and Yu, Zhuoyuan and Li, Jingliang and Lyu, Bofan and Bai, Jiaqi and Dong, Jiahua and Yang, Jianfei},
        year          = {2026},
        eprint        = {2612.28275},
        archivePrefix = {arXiv},
        primaryClass  = {cs.RO},
        url           = {https://arxiv.org/abs/2612.28275}
      }
---

<p class="post-lead">A little while ago I wrote <a href="/blog/robotics-decade/"><em>A Dozen Years of Robotics, Through My Eyes</em></a>. It walks from classic robot control, through machine learning and scaling, all the way to AI agents. My big takeaway: before robots can really be part of daily life, they need three things at once. They must <strong>generalize</strong> to new tasks, be <strong>reliable</strong>, and be <strong>fast</strong>.</p>

Not long after I finished it, Skydive came out. AI agents can now use a computer in real time, looking at the screen and acting about five times a second. Suddenly, the "agents are too slow" problem doesn't seem like such a big deal.

Feeling a bit uneasy, I spent the next few days running a lot of real-robot and simulation experiments with some students in my lab. We wanted to see how far today's newest tech can go, and then figure out which problems are still worth working on.

Here are a few demos we made with Skydive.

<div class="post-demos">
  <div class="post-demos-head">
    <span class="post-demos-title">No RL. No training data. Fully zero-shot. Real speed.</span>
    <span class="post-demos-sub">SuperServo · Skydive</span>
  </div>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-block.webp" src="/blog/assets/after-skydive/real-block.mp4"></video>
      <figcaption>Place a block <span class="post-tag">Real 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="480" poster="/blog/assets/after-skydive/sim-cube.webp" src="/blog/assets/after-skydive/sim-cube.mp4"></video>
      <figcaption>Two-arm Rubik's cube <span class="post-tag is-sim">Sim 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cups.webp" src="/blog/assets/after-skydive/real-cups.mp4"></video>
      <figcaption>Cup shuffle <span class="post-tag is-hand">Human 3×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-flower.webp" src="/blog/assets/after-skydive/real-flower.mp4"></video>
      <figcaption>Move a flower into a glass <span class="post-tag">Real 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="320" poster="/blog/assets/after-skydive/sim-belt.webp" src="/blog/assets/after-skydive/sim-belt.mp4"></video>
      <figcaption>Conveyor-belt picking <span class="post-tag is-sim">Sim 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-tennis.webp" src="/blog/assets/after-skydive/real-tennis.mp4"></video>
      <figcaption>Tennis ball into a tube <span class="post-tag">Real 1×</span></figcaption>
    </figure>
  </div>
</div>

## How does it work?

Most people have Skydive press arrow keys, or tell the robot's gripper where to go one small step at a time. We did it differently. Skydive looks at a color-and-depth (RGB-D) camera view and plans a whole series of waypoints for the task up front. We join those points into a smooth path with polynomials, and a precise, physics-based controller makes the robot follow that path closely.

While the robot is moving, Skydive can still change the upcoming waypoints on the fly. We call this [SuperServo](/precise-control/).

We noticed something fun. When the low-level control is precise enough, some tasks only need Skydive to plan once at the very start. After that it barely has to step in. It just keeps a quick eye on things.

<figure class="post-fig">
  <video class="post-media" data-autoplay muted loop playsinline preload="none" width="660" height="440" poster="/blog/assets/after-skydive/sim-tubes.webp" src="/blog/assets/after-skydive/sim-tubes.mp4"></video>
  <figcaption>Simulation: Skydive plans once, and the arm puts all three tubes in.</figcaption>
</figure>

If you're curious, have a look at our [technical report](https://arxiv.org/abs/2612.28275) (arXiv:2612.28275). Think of it as a hands-on look at what today's newest tech can do, not a paper full of theory.

To be honest, these results left the students both excited and anxious. Zero-shot skills this fast and this smooth showed up much sooner than any of us expected. For a moment it felt like our earlier work on VLAs and world action models (WAMs) no longer mattered, and we felt a bit lost.

Of course, we also ran into plenty of problems. A lot of our time went into simply writing a good prompt. Skydive isn't always dependable, either. Turning a real Rubik's cube is still hard: we spent a whole afternoon on it and only managed to turn one layer. For fast-moving tasks, Skydive still can't react quickly enough, and in some simulations we had to slow the clock down.

<figure class="post-fig">
  <video class="post-media only-light" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube-light.webp" src="/blog/assets/after-skydive/real-cube-light.mp4"></video>
  <video class="post-media only-dark" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube.webp" src="/blog/assets/after-skydive/real-cube.mp4"></video>
  <figcaption>Real Rubik's cube: a whole afternoon of trying, and one layer turned.</figcaption>
</figure>

Still, I believe newer models will fix these problems before long.

## So what's left to solve?

People say change is the only constant, but these days things change almost too fast. You can spend months on a project, and the model it's built on is out of date before reviewers even see it. Anxiety, unease, even a gut reaction against new tech: I think that's how a lot of PhD students feel right now. I often feel it too.

But here's another way to look at it. We may be at the very start of the field settling on a direction. Many questions are still open, and what everyone agrees on keeps getting overturned. That messiness is exactly what leaves room for young researchers to do original work.

I've always believed a good idea doesn't go stale just because the tools change. The same idea can carry over from control to planning, to learning, to agents.

The faster things move, the more it pays to slow down and think about the problems that won't change. Who knows, maybe one day you'll be the one to declare **JEPA Solved** 🐶.

Here are a few of my own thoughts on where to look next.

### 1. Pick the right kind of "harness" work

By harness, I mean the work of actually putting big foundation models to use on robots. I think this will be one of the main research directions from now on, but it matters which part you work on. Polishing prompts, cutting response time, patching gaps in what the model can do: the next model or two may well solve these on their own. The work worth doing is the kind that won't go out of date when a new model comes out. Even better: **the stronger the model gets, the more useful your work becomes.**

### 2. "System 0" will matter more and more

System 0 is the lowest layer of the robot: the motor control that actually moves it. Our SuperServo experiments showed us how much it matters to carry out a big model's plan accurately. Classic control may be having its moment again. In the past it had two big problems. It needed experts to spell out the goal, and it was hard to model complicated robots or environments precisely. Skydive looks like a way around the first problem, but the second is still a headache. For complex robots like dexterous hands and humanoids, learning-based methods still have a big role to play in System 0.

### 3. Reliability, safety and privacy

No matter how the technology changes, these issues always come up once robots are used in the real world. As AI models get more capable and more independent, they may only get more important. There's no shortage of work here.

### 4. Keep an eye on other fields

Sciences push each other forward. In the past two years AI has driven fast progress in math, materials, biology and more, and there is still lots of room where fields meet. Robot bodies are also still very different from ours. Take the knee: three bones, two pieces of cartilage (the menisci) and four main ligaments, with many muscles working together, plus its own lubrication and sense of touch. A robot joint today is often just a motor and a gearbox. How much thinking and control work do these finely evolved structures take off the brain? A big part of what "embodied intelligence" first meant was the intelligence that comes from the body's shape and how it evolved. There's still a lot to explore here.

<p class="post-pull">Sometimes the only difference between a good era and a bad one is how you look at it.</p>

Thanks to [Jianfei Yang](https://marsyang.site/) of [MARS Lab](http://marslab.tech) for the insights.

<div class="post-note">
  <span class="post-note-label">Update · Dec 22</span>
  <p>I wrote the post above on December 20. Just two days later, OpenAI released GPT-Ada along with robot demos, and Claude Opus 5.6 came out too. I saw it coming, but not this fast! From the demos so far, Ada seems to move robots a bit slower than our Skydive setup running on Astra 6.1. They probably rushed it out and are nowhere near the limit yet, so I expect more impressive demos soon.</p>
</div>
