---
title: "Skydive之后具身智能的未来"
date: 2026-12-20 15:54:00 +0800
updated: 2026-12-22
description: "用 Skydive 零样本操控机器人的几个实验，以及我眼中接下来真正值得解决的问题。"
image: /blog/assets/after-skydive/real-cups.webp
released: 2026-12-31
origin:
  url: "https://www.xiaohongshu.com/user/profile/627630ff0000000021029888/6b2789bf0000000004018029?xsec_token=ABlpSqoE_6Gg4vATjc5cIJNcE0o6hL8melg8Icmr3ECSU=&xsec_source=pc_user"
  date: 2026-12-20
  views: 9334   # RedNote views when the post moved here
related_bib:
  - label: "如果这篇文章对你有帮助，欢迎优先引用我们的 SuperServo 技术报告："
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

<p class="post-lead">前不久刚写了<a href="/zh/blog/robotics-decade/">《我眼中机器人发展的十几年》</a>，从传统运控、Learning、Scaling，一直聊到Agent。当时说有个感触，机器人要真正走进生活，泛化性、可靠性和效率缺一不可。</p>

没想到刚写完没多久，Skydive就来了。Agent开始能够以约 5 Hz的频率通过视觉反馈实时操控电脑。这样一来，Agent效率问题，好像也不再那么重要。

这几天怀着些许不安，和 Lab 几个同学一起尝试了大量真机和仿真实验。希望能够探索到当前最新技术所能达到的上限，进而想清楚未来还有哪些问题值得我们去解决。

先看几个我们用 Skydive 实现的 Demo。

<div class="post-demos">
  <div class="post-demos-head">
    <span class="post-demos-title">无 RL、无数据、全Zero-shot、原速回放</span>
    <span class="post-demos-sub">SuperServo · Skydive</span>
  </div>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-block.webp" src="/blog/assets/after-skydive/real-block.mp4"></video>
      <figcaption>放木块 <span class="post-tag">真机 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="480" poster="/blog/assets/after-skydive/sim-cube.webp" src="/blog/assets/after-skydive/sim-cube.mp4"></video>
      <figcaption>双臂还原魔方 <span class="post-tag is-sim">仿真 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cups.webp" src="/blog/assets/after-skydive/real-cups.mp4"></video>
      <figcaption>交换杯子 <span class="post-tag is-hand">人工 3×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-flower.webp" src="/blog/assets/after-skydive/real-flower.mp4"></video>
      <figcaption>把花移入玻璃杯 <span class="post-tag">真机 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="320" poster="/blog/assets/after-skydive/sim-belt.webp" src="/blog/assets/after-skydive/sim-belt.mp4"></video>
      <figcaption>传送带抓取 <span class="post-tag is-sim">仿真 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-tennis.webp" src="/blog/assets/after-skydive/real-tennis.mp4"></video>
      <figcaption>网球入筒 <span class="post-tag">真机 1×</span></figcaption>
    </figure>
  </div>
</div>

## 我们是如何实现的？

不同于大家直接让 Skydive 操控方向键，或者实时、step by step 地给出机器人末端位置的方式，我们让 Skydive 根据 RGB-D 感知到的空间信息，直接规划出 Long-horizon 轨迹点，再用多项式连成平滑轨迹，最后由模型控制进行高精度跟踪。

运行过程中，Skydive 仍然可以实时调整后续的目标点。我们称之为 [SuperServo](/precise-control/)。

这里面有一个挺有意思的现象。当底层控制足够精准时，一些任务只需要Skydive 在最开始规划一次，后续几乎不需要再介入，仅需实时快速监测即可。

<figure class="post-fig">
  <video class="post-media" data-autoplay muted loop playsinline preload="none" width="660" height="440" poster="/blog/assets/after-skydive/sim-tubes.webp" src="/blog/assets/after-skydive/sim-tubes.mp4"></video>
  <figcaption>仿真：Skydive 只规划一次，机械臂连续插入三根试管。</figcaption>
</figure>

感兴趣的同学可以看看我们的 [Technical Report](https://arxiv.org/abs/2612.28275)（arXiv:2612.28275）。这个报告更多是一次前沿技术探索，不用期待太多理论上的insight。

说实话，看到这些惊艳的实验结果，同学们是既激动又焦虑。这种速度且丝滑的 Zero-shot 能力，好像比预想中来得早了太多。恍惚间觉得，之前做的 VLA、WAM 工作好像都没了意义，一下子迷茫了起来。

当然，实验中我们也发现了很多问题。比如我们相当一部分时间其实花在了如何写好一个 Prompt 上；有些时候 Skydive 也并不靠谱，比如真机拧魔方依旧很难，尝试一下午我们也只成功转动了一层；对于一些高动态任务，Skydive 的响应速度依旧不够快，部分仿真实验还需要放慢时钟。

<figure class="post-fig">
  <video class="post-media only-light" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube-light.webp" src="/blog/assets/after-skydive/real-cube-light.mp4"></video>
  <video class="post-media only-dark" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube.webp" src="/blog/assets/after-skydive/real-cube.mp4"></video>
  <figcaption>真机拧魔方：尝试了一下午，只成功转动了一层。</figcaption>
</figure>

但我相信，随着模型的不断更新迭代，这些问题不久后就会得到解决。

## 未来还有哪些问题？

都说唯有变化是永恒的，但这个时代似乎变化得有些过快了。辛辛苦苦做了几个月的工作，可能还没送到审稿人手里，Backbone 就已经过时了。焦虑、不安，甚至对新技术的本能抗拒，我想是这个时代不少 PhD 的真实写照，我自己也时常如此。

但换个角度想，我们或许正处在一个技术路线刚刚开始收敛的时代。很多问题尚无定论，很多共识被反复推翻。恰恰是这种混沌，给年轻人原创性的工作留下了大量空间。

我始终觉得，好的 insight 不会轻易随着时代和技术的更迭而过时。同样的思想，完全可以跨越控制、规划、学习、agent等不同领域。

越是技术迭代得快，或许越值得慢下来，想一想那些不太会变的问题。说不定哪天，你也可以 **JEPA Solved** 🐶。

接下来分享几点我个人视角的一些看法。

### 1. Harness 的方向要选好

Harness，简单来说就是如何把基模真正用到机器人上。我觉得这会是接下来的一个主流研究方向，但方向要选好。像打磨 Prompt、降低推理延时、弥补模型自身能力不足等问题，很可能基模迭代一两代就解决了。更值得关注的是那些不会随着基模迭代而过时的 Framework，最好是**基模越强，它越好用。**

### 2. System 0 会越来越重要

System 0 就是最底层的运动控制。SuperServo 的实验让我们意识到，能否把大模型的想法准确执行出来至关重要。传统运控的机会好像又来了。过去运控主要面临两个问题，一是依赖专家设计目标，二是机器人或环境复杂起来之后难以精确建模。有了 Skydive，第一个问题似乎有了解决的路径，但第二个依旧令人头疼。尤其是围绕灵巧手、人形机器人等复杂系统的 System 0，Learning-based 方法依旧大有用武之地。

### 3. 可靠性、安全性和隐私性

无论技术如何发展，到了实际应用层面，这几个问题始终绕不开。甚至随着大模型能力越来越强，自主权越来越大，这些问题可能会愈发突出。完全不用担心没工作可做。

### 4. 多关注其他学科的进展

科学的发展是相互促进的。这两年 AI 给数学、材料、生物等领域带来的进展也是突飞猛进，如何大学科交叉依旧是一片空间。目前机器人的身体构造和人类依旧相去甚远。就拿膝盖来说，三块骨头、两片半月板、四条主要韧带，外加多块肌肉协同工作，还自带润滑和感知。而机器人的一个关节，目前可能就是一个电机加一个减速器。自然界经过漫长进化形成的这些精细结构，究竟替大脑分担了多少计算和控制工作？Embodied Intelligence 最初的含义中，很重要的一部分就是形态进化所带来的智能。这方面依旧有很大的想象空间。

<p class="post-pull">有时候，好时代与坏时代之间，或许只差一个看待它的角度。</p>

感谢飞哥 [杨剑飞](https://marsyang.site/) [MARS Lab](http://marslab.tech) 的insight。

<div class="post-note">
  <span class="post-note-label">12 月 22 日更新</span>
  <p>上面写于 12 月 20 日，没想到短短两天，OpenAI 就发布了 GPT-Ada，还放出了机器人 Demo，Claude Opus 5.6 也更新了。虽然有所预料，但也没想到这么快！单看目前放出的 Demo，感觉 Ada 操控机器人的速度，好像还不及我们用基于 Astra 6.1 的 Skydive 跑出来的效果。估计他们也是急匆匆了，远没达到上限，后续应该还会陆续放出牛的Demo～</p>
</div>
