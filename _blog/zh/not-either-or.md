---
title: "具身智能可以不用非此即彼"
date: 2027-01-01 12:00:00 +0800
image: /blog/assets/not-either-or/toss.webp
byline: "Jindou Jia"
author_image: /blog/assets/not-either-or/jindou-jia.webp
coauthor:
  name: "Jianfei Yang"
  image: /blog/assets/not-either-or/jianfei-yang.webp
  url: https://marsyang.site/
cite_author: "Jia, Jindou and Yang, Jianfei"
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

新年伊始，结合我们最近一点进展，聊聊具身智能的大模型、小模型、传统规控和 code。

这几天我们沿着 SuperServo（[arXiv:2612.28275](https://arxiv.org/abs/2612.28275)）的主干路线，调出来了一个极其general的灵巧手控制框架。

老规矩，先看效果。

<div class="post-demos is-four">
  <div class="post-demos-head">
    <span class="post-demos-title">同一套 system、全部 zero-shot、原速播放</span>
    <span class="post-demos-sub">仿真</span>
  </div>
  <p class="post-demos-group">手内旋转和拧</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/face.webp" src="/blog/assets/not-either-or/face.mp4"></video>
      <figcaption>转方块 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/ball.webp" src="/blog/assets/not-either-or/ball.mp4"></video>
      <figcaption>转球 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/twirl.webp" src="/blog/assets/not-either-or/twirl.mp4"></video>
      <figcaption>转笔 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/screw.webp" src="/blog/assets/not-either-or/screw.mp4"></video>
      <figcaption>拧螺丝 <span class="post-tag is-sim">节选 1×</span></figcaption>
    </figure>
  </div>
  <p class="post-demos-group">抛接、编绳、写字、推牌</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/toss.webp" src="/blog/assets/not-either-or/toss.mp4"></video>
      <figcaption>来回抛接球 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/braid.webp" src="/blog/assets/not-either-or/braid.mp4"></video>
      <figcaption>编绳子 <span class="post-tag is-sim">节选 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/brush.webp" src="/blog/assets/not-either-or/brush.mp4"></video>
      <figcaption>写毛笔字 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/domino.webp" src="/blog/assets/not-either-or/domino.mp4"></video>
      <figcaption>推多米诺 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
  </div>
  <p class="post-demos-group">抓取和摆放</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/block.webp" src="/blog/assets/not-either-or/block.mp4"></video>
      <figcaption>叠积木 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/nest.webp" src="/blog/assets/not-either-or/nest.mp4"></video>
      <figcaption>套杯子 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/pencil.webp" src="/blog/assets/not-either-or/pencil.mp4"></video>
      <figcaption>铅笔入筒 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/apple.webp" src="/blog/assets/not-either-or/apple.mp4"></video>
      <figcaption>苹果入碗 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
  </div>
  <p class="post-demos-group">移动底盘搬运</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/carry.webp" src="/blog/assets/not-either-or/carry.mp4"></video>
      <figcaption>搬到另一张桌子 <span class="post-tag is-sim">节选 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/detour.webp" src="/blog/assets/not-either-or/detour.mp4"></video>
      <figcaption>绕开障碍来回送 <span class="post-tag is-sim">节选 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/collect.webp" src="/blog/assets/not-either-or/collect.mp4"></video>
      <figcaption>从两张桌子取东西 <span class="post-tag is-sim">节选 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/clear.webp" src="/blog/assets/not-either-or/clear.mp4"></video>
      <figcaption>收桌子 <span class="post-tag is-sim">节选 1×</span></figcaption>
    </figure>
  </div>
</div>

<figure class="post-fig is-wall">
  <figcaption>100 个 tasks</figcaption>
  <video class="post-media" data-autoplay muted loop playsinline preload="none" width="1280" height="916" poster="/blog/assets/not-either-or/all-100-2.webp" src="/blog/assets/not-either-or/all-100-2.mp4"></video>
</figure>

实现具有**高泛化、高效率以及高成功率**的机器人作业一直是具身智能的目标。目前的路线百花齐放，有大模型、小模型、传统规控，也有纯 code。2026 年末，具身智能圈里讨论最热闹的一个话题，大概就是路线到底会收敛到哪一条。一方面Claude/GPT模型一代代更新，小模型原来负责的 plan，正在被一点点拿走；另一方面AI 写 code 越来越强，有人发现直接实时生成code控制机器人效果也不错。至于传统规控，也有一批人发现好像又多了很多机会。

我们自己也在这些讨论里摇摆过，尝试捕捉到一些未来的发展趋势。后来想想，不如找一件足够难的事，亲手测一测，毕竟“[<em>凡是我不能创造的，我就没有真正理解</em>](https://digital.archives.caltech.edu/ark:77914/66pfxf)”。

我们选了灵巧手。它大概是机器人里最难控制的那一批，几十个关节，非线性强，接触又多。强如 Astra 6.3、Opus 5.6，能很快想明白一件事该怎么做，却很难又快又准地直接 plan 出每个关节该怎么动。如上述demo所示，**我们的目标是一个general、agile、reliable的框架完成各类不同任务**。结果的惊艳程度显而易见，即使目前只是仿真。

## 我们是如何实现的？

简单来说，它是一个分层的架构，而不是某一条特定的路线。

**1. 大模型理解任务，做上层 plan。** Claude、GPT 这类 LLM 看着 RGB-D 相机的画面和本体感知，理解任务需求，然后用我们设计的一套语言写一句短指令，我们给它起名叫 **RobotLang**（灵巧手语）。比如叠积木，它写的原话是这样的：

```
thumb @1; index+middle @7; grip 5 | move 0 0 80 | move @2 to @3 0 0 78 | move @2 to @3 0 0 49 | out 40 | move 0 0 80 | done
```

`@1`、`@7` 是它在图上点的位置。翻译过来就是，拇指按住 1 号点，食指和中指按住 7 号点，用 5 牛的力捏住，抬起来，把积木上的 2 号点先送到 3 号点上方，再放下去，松手，收工。除了抓和移，它还能说转动、绕圈、拧、两手抛接、开动底盘，也可以说一句“重来”。具体一次想多远，由它自己定。整个过程不会接受任何特权信息。

<figure class="post-fig">
  <video class="post-media" aria-label="大模型看图找点，写一句短指令" data-autoplay muted loop playsinline preload="none" width="1280" height="720" poster="/blog/assets/not-either-or/how-plan-zh.webp?v=4" src="/blog/assets/not-either-or/how-plan-zh.mp4?v=4"></video>
</figure>

**2. 轨迹优化把 plan 变成动作。** 底层会算出许多种手型和手臂姿态，筛掉会碰撞的、够不着的、关节快转到头的，留下一个安全可行的，再用三次多项式连成光滑轨迹。这一步很快，我们统计了这几天的 1295 句指令，一半在 2 秒内算完。

<figure class="post-fig">
  <video class="post-media" aria-label="筛选手型，连成光滑轨迹" data-autoplay muted loop playsinline preload="none" width="1280" height="720" poster="/blog/assets/not-either-or/how-way-zh.webp" src="/blog/assets/not-either-or/how-way-zh.mp4"></video>
</figure>

**3. Model-based 控制器把动作做准。** 常用的 PD 控制要等误差出来了才去纠正，所以动起来总会慢半拍而且速度快的时候误差不小。我们的手臂改用 model-based 控制，直接根据机器人的动力学模型算出该用多大的力，模型没算准的部分再由[干扰观测器](https://ieeexplore.ieee.org/document/10288520)实时估计并补偿掉。这样哪怕手里突然多了 1 公斤的东西，运动中的误差也不到 1 毫米。这里的 model 是传统规控里说的动力学模型，也就是描述机器人受多大力、会怎么动的一组物理方程，不是神经网络模型。灵巧手也采用model-based control.

<figure class="post-fig">
  <video class="post-media" aria-label="机器人原速执行" data-autoplay muted loop playsinline preload="none" width="1280" height="720" poster="/blog/assets/not-either-or/how-move-zh.webp" src="/blog/assets/not-either-or/how-move-zh.mp4"></video>
</figure>

<figure class="post-fig">
  <img class="post-media only-light" src="/blog/assets/not-either-or/load-zh.webp" width="1440" height="720" loading="lazy" alt="两只手臂举着 10 公斤的箱子画圈：期望轨迹、纯 PD 和 model-based 加干扰观测器">
  <img class="post-media only-dark" src="/blog/assets/not-either-or/load-zh-dark.webp" width="1440" height="720" loading="lazy" alt="两只手臂举着 10 公斤的箱子画圈：期望轨迹、纯 PD 和 model-based 加干扰观测器">
</figure>

**4. 外加不经过LLM的纠偏反馈。** 设计了中间层反馈纠错机制。比如写毛笔字，相机会一直看着笔尖落在哪，偏了就当场修正。这些机制也不会聚焦到具体任务。

SuperServo 这种分层结构有几个好处：

- **不会随着大模型的迭代而失效，反而会跟着越来越强。** 大模型每升级一代，底层不用动，思考的时间会越来越短，也越来越靠谱。
- **执行效率高。** 不用走一步想一步，想好一句，就能连贯地做完一段动作。完成任务时间相对可控，视频demo也无需再加速。
- **对大模型的依赖没那么重。** 任务理解和空间推理够用即可，容错空间也大，大模型偶尔判断失误，不至于让机器人发散。

当然，这套架构不是一次就搭好的，而是我们不断加任务、不断改代码，和 AI 一起磨出来的。其中最花心思的是 RobotLang，既要足够 general，又要让大模型用得顺手。最初 4 个任务，来回改了十几版。后来编绳子，三根软绳编成辫子，是我们从没碰过的柔性物体，没有为它改过底层。到现在一共做成了 100 个任务，后面的 75 个，底层一行都没动过。

<figure class="post-fig">
  <img class="post-media only-light" src="/blog/assets/not-either-or/curve-zh.webp?v=13" width="1440" height="748" loading="lazy" alt="每增加一个任务，底层要改多少代码，以及 RobotLang 累计有多少技能">
  <img class="post-media only-dark" src="/blog/assets/not-either-or/curve-zh-dark.webp?v=13" width="1440" height="748" loading="lazy" alt="每增加一个任务，底层要改多少代码，以及 RobotLang 累计有多少技能">
</figure>

上面这张图我觉得非常有意思。图里算的是所有任务共用的底层代码：RobotLang 本身，以及它背后的规划、避障、力控、手内旋转和抛接。这条曲线刚开始并不是一路往下的。每碰到一种完全不同的技能动作，它都会再跳一下。这 100 个任务一共花了 34 个小时左右，其中光是手内旋转这一项就占了约 13 个小时，而后面 75 个加起来只用了约 1.5 小时。这些时间不只是在开发底层，也包括从 0 到 1 把这些任务搭建出来。

## 那小模型还有用吗？

做到这里，我们一度觉得答案已经很清楚了。只要把 LLM 到底层之间的 RobotLang 打磨好，大部分灵巧作业都能 general 地解决，小模型似乎不再需要了。直到我们开始挑战转笔动作。本着足够general的诉求，我们要的不是一份转笔的程序，而是一个通用的旋转技能，同一套东西既能转笔，也能转球、转木块。

一开始还是想用纯 code 硬啃，让规划器在仿真里反复搜索手指该怎么拨、怎么换。结果算 1 秒的动作要花大约 90 秒，还经常失败。我们又写规则，让手指按顺序轮流归位，试了 240 组参数，几乎没有起色。于是我们换了个很小的模型，一个两层的 MLP，两万多个参数。它用的是我们之前提出的 [ODE Policy](https://arxiv.org/abs/2611.01729) 的形式，网络输出的不是手指该去哪，而是手指接下来该怎么动，积分之后才是真正的动作，这样动作不会突然跳。它不知道手里的东西叫什么，只知道通过画面感知到的外形、位置，以及指尖离它有多远。稍加尝试之后，我们写了很久都没写出来的动作，小模型很快就做出来了。

最后，同一个小模型能转笔、转球、转木块，一些训练时没见过的尺寸也能转。RobotLang 里也就多了一句话，`spin 90`，意思是把指尖上的东西转 90 度。大模型依旧只管上层抽象的plan。

有意思的是，我们还试了两只手来回抛接球。原本以为这种运动性强肯定得靠小模型，结果纯规划也做成了。

## 这套 system 的成本如何？

比我们预想的少很多。从解析的部分到小模型，前后一共 34 个小时左右，用掉的模型额度不超过两个 Pro 的 Claude（按 34 个小时折算不超过 25 人民币），远小于之前 VLA、WAM、foundation skills 这些路线的成本。所有实验，还都是在一台 4060 笔记本上跑出来的。

不过有一个感触，整个research过程感受并不优美，甚至可以说极其工程化。没有那种想通一个 insight、然后问题迎刃而解的愉悦。但现实是，它确实带来了以前很难想象的效率。以前需要花半把月采数据，才能换来机器人学会几件事，现在 34 个小时左右，就能做出一个完成上百种任务的单一 system。

## 这件事还可以怎么看？

**1. 搭 pipeline，本身就是一种持续学习。** 前面说的不断加任务、不断改代码，回头看其实就是一个学习的过程。每改一次底层，我们都会把难的老任务重新跑一遍，避免 catastrophic forgetting。感觉得益于良好结构化的 RobotLang，很少会像神经网络那样出现 catastrophic forgetting 的现象。这样看，它也算一种高效的 continual learning，只是学到的东西，写在了一行行看得懂的代码里。不少人关注的可解释性问题，好像也就这么顺带被解决了。

碰到难的任务，LLM 往往也不会一下就成功。但只要让它记着前面是怎么失败的，继续试，它很快就能学到东西。印象最深的是把一颗平躺的螺栓拿起来倒立。细杆贴着桌面，手指根本捏不牢。它自己推倒重来了 9 次，换手指、换角度、换力度，最后想到用两只手配合，做成了。整个过程没有人告诉它该怎么办。有了这次经验，换了新布局以后，有时直接可以一次成功。

<div class="post-demos is-two">
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/not-either-or/bolt-a.webp" src="/blog/assets/not-either-or/bolt-a.mp4"></video>
      <figcaption>新布局 1，一次成功 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/not-either-or/bolt-b.webp" src="/blog/assets/not-either-or/bolt-b.mp4"></video>
      <figcaption>新布局 2，一次成功 <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
  </div>
</div>

**2. 结构化，到底是好是坏？** 这里说的结构化，大概是指把任务怎么拆、每一步怎么做，用 code、规则或者物理模型明明白白地写出来，而不是全部交给神经网络自己去学。过去几年，大家普遍信奉 [bitter lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)，觉得引入物理先验、引入结构，迟早会约束住 general 的性能。我们在之前的 blog 里也说过，VLA/WAM学习过程重先验要引入得足够克制。现在部分人观念开始有所转变。以前结构化的方法做不到 general，也许错不在结构，只是人的精力、智力太有限，写不完。换个角度想，毕竟神经网络也是各种structures的抽象总结的一种方式。

很多年前，scaling 的推崇者努力向传统学者证明，只要数据和规模上去，就能 general。现在好像又反过来了，结构的规模上去，也有可能 general，暂且称呼它为 structure scaling。当然这也是目前初步趋势，后面发展成啥样还得拭目以待。也许大家从来都不是互斥的，只是在合适的时候，需要互相借一把力。

**3. 和 Heuristic Learning 的关系。** 这几天火起来的 [HL](https://trinkle23897.github.io/beating-neural-nets/)，和我们的做法其实本质上很像，走的都是 code as anything 的路线，也就是用 code 而不是全神经网络来实现各种能力。HL 的效果确实惊艳，我们也很受启发。只是两边的侧重点不太一样，HL 更多是让大模型针对某个任务直接写出一份完整的 code，我们则更看重 skill 的积累，把常用的动作一个个沉淀到 RobotLang 里。就像前面那张图，技能攒到 14 个以后，后面 75 个任务直接拿来组合就够了。

对机器人来说，我们觉得没有必要每来一个任务，就让大模型秒级写出一份全新的 code。有了积累好的技能，大模型只要秒级 plan 出离散可解释的空间目标就行，这样也更容易，容错率也更高。目标点错了几毫米，底层还能帮忙兜一把；code 里错了一个符号，可能就直接飞了。打个比方，一条路是每次都让大模型从头造一辆车，另一条路是先把车造好，之后只让它握方向盘。另外，无人机这种要靠上千赫兹的控制才能稳住自己的系统，就算大家都觉得大模型的速度还有很大改善空间，我依旧觉得让它实时写 code 或者直接输出高频底层指令不太可行，或许分层架构更现实一些，从目前效果来看也是足够的。

## 还有哪些问题没解决？

**1. 思考时间。** 这部分比较依赖大模型的响应速度。即使做了效率优化，难一点的任务，有时仍要想上几十秒甚至几分钟。值得强调的是，除了最早 3 个任务用 Skydive 试过，后面我们全程只用了 Claude，还没用上响应速度更快的 Skydive。没办法，GPT 对机器人实验的防御性太强。我们相信随着大模型迭代，它会越来越快。其次只把上层空间目标plan交给LLM，对LLM的推理能力要求不会太高，或许也可打破O厂A厂在这方面的垄断。

**2. 环境感知。** 这套 pipeline 依赖对环境的精确感知。在室内，多加几个摄像头还能应付；到了户外这些非结构化的场景，应该还有不少问题要解决。不知道有AI code的加持下，非结构化感知的上限又在哪~

**3. Sim-to-real。** 真机上还能不能行？之前用夹爪机械臂验证 SuperServo 时，我们也被问过同样的问题。当时的经验是，这个范式还算可靠，迁移到真机没有想象中那么难。下面这些真机实验，前后也就花了 1-2 个白天，其中大部分时间还是耗在和 GPT 的真机防御机制博弈上。但灵巧手多了那么多接触，具体如何，仍需要去试。

<div class="post-demos is-two">
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cups.webp" src="/blog/assets/after-skydive/real-cups.mp4"></video>
      <figcaption>交换杯子 <span class="post-tag is-hand">人工 3×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media only-light" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube-light.webp" src="/blog/assets/after-skydive/real-cube-light.mp4"></video>
      <video class="post-media only-dark" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube.webp" src="/blog/assets/after-skydive/real-cube.mp4"></video>
      <figcaption>拧魔方一层 <span class="post-tag">真机 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-tennis.webp" src="/blog/assets/after-skydive/real-tennis.mp4"></video>
      <figcaption>网球入筒 <span class="post-tag">真机 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-flower.webp" src="/blog/assets/after-skydive/real-flower.mp4"></video>
      <figcaption>把花移入玻璃杯 <span class="post-tag">真机 1×</span></figcaption>
    </figure>
  </div>
</div>

**4. Prompt engineering。** 有些任务，还比较依赖 prompt 写得有多细。比如可乐罐大概多重，摇柄从哪个方向捏更顺手。这些对人来说是常识，可到底该告诉它多少，我们现在也没有把握好。或许随着 LLM 继续迭代，这件事会越来越省心。

**5. 动作还比较机械。** 现在这些动作看起来还偏机械化。感觉通过提升轨迹优化的算法，应该可以进一步改善，或者上小模型。

## 写在最后

做完这些再回头看开头的问题，路线到底会收敛到哪一条，可能压根不用太纠结。没有大模型，换个任务就得有人重新想一遍，难以zero-shot；没有传统运控，无法长时可靠的执行至目标，难以实现高效率；没有小模型，转笔这道坎我们到现在可能还没迈过去。至少在今天，他们完全不用非此即彼，只要有机的分层结合，就完全可以可靠地落地。

回想 2026 这一年，发生了太多不可思议的事。2027 大概也不会平静，新的技术会来，我们上百年来深信的一些东西，也可能在某个早上醒来就变了。LLM 推理能力和速度的上限在哪？创新本身，会不会也是一件可以被规律化、并学会的事？AI for Science 会带来怎样的突破？人类有没有机会，再往宇宙和哲学的边界多走一步？未来的人们，又会从哪里找到活着的意义？这些问题，我们目前都没有答案，应该都是怀揣着期待又有一丝害怕吧。不过就像那句话说的，“[<em>我们只能看到前方很短的距离，但已经能看到有很多事要做。</em>](https://doi.org/10.1093/mind/LIX.236.433)”

“[<em>这是最好的时代，这是最坏的时代。</em>](https://www.gutenberg.org/files/98/98-h/98-h.htm)”变化来的时候，焦虑是难免的。新的一年，愿我们继续 [**think deeply, innovate boldly, and build robots that are smarter and warmer.**](http://marslab.tech)

感谢和 [Mengfei Zhao](https://murphyzhao.com/)、[Meng Wang](https://scholar.google.com/citations?user=Lu7YFHsAAAAJ&hl=zh-CN) 的讨论。最终有效的路线，大概会是所有人的 idea 一起碰撞出来的。以上只是我们一些不成熟的看法，欢迎交流指正。
