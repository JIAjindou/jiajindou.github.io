---
title: "Embodied AI Doesn't Have to Be Either/Or"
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

The new year has just begun, and we have made a little progress lately. So I'd like to talk about large models, small models, classical planning and control, and code in embodied AI.

Over the past few days, we followed the main idea of SuperServo ([arXiv:2612.28275](https://arxiv.org/abs/2612.28275)) and built a remarkably general control framework for dexterous hands.

As always, results first.

<div class="post-demos is-four">
  <div class="post-demos-head">
    <span class="post-demos-title">One system. Fully zero-shot. Real speed.</span>
    <span class="post-demos-sub">Simulation</span>
  </div>
  <p class="post-demos-group">Turning and screwing</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/face.webp" src="/blog/assets/not-either-or/face.mp4"></video>
      <figcaption>Turn a cube <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/ball.webp" src="/blog/assets/not-either-or/ball.mp4"></video>
      <figcaption>Turn a ball <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/twirl.webp" src="/blog/assets/not-either-or/twirl.mp4"></video>
      <figcaption>Spin a pen <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/screw.webp" src="/blog/assets/not-either-or/screw.mp4"></video>
      <figcaption>Drive a screw <span class="post-tag is-sim">1× excerpt</span></figcaption>
    </figure>
  </div>
  <p class="post-demos-group">Toss, plait, write, topple</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/toss.webp" src="/blog/assets/not-either-or/toss.mp4"></video>
      <figcaption>Toss and catch <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/braid.webp" src="/blog/assets/not-either-or/braid.mp4"></video>
      <figcaption>Plait three cords <span class="post-tag is-sim">1× excerpt</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/brush.webp" src="/blog/assets/not-either-or/brush.mp4"></video>
      <figcaption>Write with a brush <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/domino.webp" src="/blog/assets/not-either-or/domino.mp4"></video>
      <figcaption>Topple dominoes <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
  </div>
  <p class="post-demos-group">Pick and place</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/block.webp" src="/blog/assets/not-either-or/block.mp4"></video>
      <figcaption>Stack blocks <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/nest.webp" src="/blog/assets/not-either-or/nest.mp4"></video>
      <figcaption>Nest cups <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/pencil.webp" src="/blog/assets/not-either-or/pencil.mp4"></video>
      <figcaption>Pencil in a cup <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/apple.webp" src="/blog/assets/not-either-or/apple.mp4"></video>
      <figcaption>Apple in a bowl <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
  </div>
  <p class="post-demos-group">Carrying with a mobile base</p>
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/carry.webp" src="/blog/assets/not-either-or/carry.mp4"></video>
      <figcaption>To the other table <span class="post-tag is-sim">1× excerpt</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/detour.webp" src="/blog/assets/not-either-or/detour.mp4"></video>
      <figcaption>Around obstacles <span class="post-tag is-sim">1× excerpt</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/collect.webp" src="/blog/assets/not-either-or/collect.mp4"></video>
      <figcaption>From two tables <span class="post-tag is-sim">1× excerpt</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="480" height="414" poster="/blog/assets/not-either-or/clear.webp" src="/blog/assets/not-either-or/clear.mp4"></video>
      <figcaption>Clear the table <span class="post-tag is-sim">1× excerpt</span></figcaption>
    </figure>
  </div>
</div>

<figure class="post-fig is-wall">
  <figcaption>100 tasks</figcaption>
  <video class="post-media" data-autoplay muted loop playsinline preload="none" width="1280" height="916" poster="/blog/assets/not-either-or/all-100-2.webp" src="/blog/assets/not-either-or/all-100-2.mp4"></video>
</figure>

Embodied AI has always wanted robots that **generalize well, work fast, and succeed most of the time**. Right now there are all kinds of routes: large models, small models, classical planning and control, and pure code. At the end of 2026, the hottest topic in our circle was probably which route everything will converge to. On one side, Claude and GPT keep getting better, and the planning that small models used to do is being taken away bit by bit. On the other side, AI writes better and better code, and some people found that simply generating code on the fly can control a robot quite well. And in classical planning and control, many people feel that new opportunities have opened up again.

We went back and forth in these debates too, trying to catch a glimpse of where things are heading. In the end we thought: why not pick something hard enough, and try it out with our own hands? After all, "[<em>What I cannot create, I do not understand.</em>](https://digital.archives.caltech.edu/ark:77914/66pfxf)"

We picked dexterous hands. They are probably among the hardest robots to control: dozens of joints, strong nonlinearity, and contact everywhere. Even models as strong as Astra 6.3 and Opus 5.6 can quickly work out *what* to do, but they struggle to say, quickly and precisely, how every joint should move. As the demos show, **our goal is one general, agile, and reliable framework for all kinds of tasks**. The results speak for themselves, even though they are only in simulation for now.

## How did we do it?

Put simply, it is a layered architecture, not one particular route.

**1. A large model understands the task and makes the high-level plan.** An LLM such as Claude or GPT looks at the RGB-D camera images and the robot's own state, works out what the task needs, and writes one short command in a language we designed, which we call **RobotLang**. For stacking blocks, this is exactly what it wrote:

```
thumb @1; index+middle @7; grip 5 | move 0 0 80 | move @2 to @3 0 0 78 | move @2 to @3 0 0 49 | out 40 | move 0 0 80 | done
```

`@1` and `@7` are points it marked on the image. In plain words: put the thumb on point 1, put the index and middle fingers on point 7, squeeze with 5 newtons, lift, bring point 2 of the block above point 3, lower it, let go, done. Besides grasping and moving, it can also ask the hand to turn, circle, screw, toss and catch between two hands, or drive the mobile base. It can also just say "start over." How far ahead it thinks each time is up to the model. The whole process never takes in any privileged information.

<figure class="post-fig">
  <video class="post-media" aria-label="The large model points at the picture and writes one short command" data-autoplay muted loop playsinline preload="none" width="1280" height="720" poster="/blog/assets/not-either-or/how-plan-en.webp?v=4" src="/blog/assets/not-either-or/how-plan-en.mp4?v=4"></video>
</figure>

**2. Trajectory optimization turns the plan into motion.** The lower layer computes many possible hand shapes and arm poses. It throws out the ones that collide, can't reach, or turn a joint almost as far as it can go, keeps one that is safe and feasible, and connects everything into a smooth path with cubic polynomials. This step is fast. We counted 1,295 commands from these days, and half of them were computed within 2 seconds.

<figure class="post-fig">
  <video class="post-media" aria-label="Hand shapes are sorted out and a smooth path is drawn" data-autoplay muted loop playsinline preload="none" width="1280" height="720" poster="/blog/assets/not-either-or/how-way-en.webp" src="/blog/assets/not-either-or/how-way-en.mp4"></video>
</figure>

**3. Model-based controllers make the motion precise.** The usual PD control only corrects an error once it has appeared, so the arm always runs a bit late and the error is not small at high speed. Our arms use model-based control instead, which works out the torque directly from the robot's dynamics model, while a [disturbance observer](https://ieeexplore.ieee.org/document/10288520) estimates whatever the model gets wrong and cancels it in real time. Even when the hand suddenly holds an extra kilogram, the error during motion stays under 1 millimeter. The "model" here is the dynamics model of classical control, a set of physical equations that say how the robot moves under given forces, and not a neural network. The dexterous hand uses model-based control too.

<figure class="post-fig">
  <video class="post-media" aria-label="The robot carries it out at true speed" data-autoplay muted loop playsinline preload="none" width="1280" height="720" poster="/blog/assets/not-either-or/how-move-en.webp" src="/blog/assets/not-either-or/how-move-en.mp4"></video>
</figure>

<figure class="post-fig">
  <img class="post-media only-light" src="/blog/assets/not-either-or/load-en.webp" width="1440" height="720" loading="lazy" alt="Both arms draw a circle with a 10 kg box: desired path, PD only, and model-based control with a disturbance observer">
  <img class="post-media only-dark" src="/blog/assets/not-either-or/load-en-dark.webp" width="1440" height="720" loading="lazy" alt="Both arms draw a circle with a 10 kg box: desired path, PD only, and model-based control with a disturbance observer">
</figure>

**4. Plus corrections that don't go through the LLM.** We built a feedback layer in the middle that fixes errors. When writing with a brush, for example, the cameras keep watching where the tip lands and correct it on the spot. None of these mechanisms is made for one specific task.

This layered SuperServo design has a few benefits:

- **It won't go out of date as large models improve. It gets stronger with them.** With each new generation of models, the lower layer stays the same, while thinking gets shorter and more dependable.
- **It acts efficiently.** It doesn't have to stop and think at every step. Once one command is thought through, the whole stretch of motion runs in one go. The time a task takes stays fairly predictable, and the demo videos don't need to be sped up.
- **It doesn't lean too hard on the large model.** Good-enough task understanding and spatial reasoning will do, and there is plenty of room for error. If the model misjudges now and then, the robot doesn't go out of control.

Of course, this architecture was not built in one go. We kept adding tasks and changing the code, and shaped it together with AI. RobotLang took the most care. It had to be general enough, and it also had to feel natural for the large model to use. The first 4 tasks took more than ten rounds of changes. Later came plaiting: three soft cords woven into a braid. We had never touched deformable objects before, and we didn't change the lower layer for it. By now, 100 tasks have been solved, and for the last 75, not a single line of the lower layer was touched.

<figure class="post-fig">
  <img class="post-media only-light" src="/blog/assets/not-either-or/curve-en.webp?v=13" width="1440" height="748" loading="lazy" alt="Words of low-level code changed for each new task, and the number of skills in RobotLang so far">
  <img class="post-media only-dark" src="/blog/assets/not-either-or/curve-en-dark.webp?v=13" width="1440" height="748" loading="lazy" alt="Words of low-level code changed for each new task, and the number of skills in RobotLang so far">
</figure>

I find the chart above really interesting. It counts the low-level code that all tasks share: RobotLang itself, and the planning, obstacle avoidance, force control, in-hand turning and tossing behind it. At the beginning, the curve does not go straight down. Each time we met a completely different kind of skill, it jumped again. All 100 tasks took around 34 hours in total. In-hand turning alone took about 13 of them, while the last 75 tasks together took only about 1.5 hours. This is not just time spent on the lower layer. It also includes building the tasks themselves from scratch.

## So, are small models still useful?

At this point, we thought the answer was clear. Polish RobotLang, the link between the LLM and the lower layer, and most dexterous tasks can be solved in a general way. Small models no longer seemed necessary. Then we tried spinning a pen. Since we cared about being general, we didn't want a pen-spinning program. We wanted one general turning skill that could spin a pen, a ball, or a block.

At first we tried to brute-force it with pure code, letting a planner search in simulation for how the fingers should push and switch. One second of motion took about 90 seconds to compute, and it still failed often. Then we wrote rules that made the fingers return to their places one after another. We tried 240 sets of parameters and saw almost no improvement. So we switched to a very small model, a two-layer MLP with a little over twenty thousand parameters. It takes the form of our earlier [ODE Policy](https://arxiv.org/abs/2611.01729): the network doesn't say where the fingers should be, but how they should move next, and integrating that gives the actual motion, so the fingers never jump. It doesn't know what it is holding. It only knows the shape and position as perceived from the camera images, and how far each fingertip is from the object. We had spent a long time failing to write that motion by hand, and after a few tries, the small model picked it up quickly.

In the end, the same small model can spin a pen, a ball, and a block, including some sizes it never saw in training. RobotLang gained just one more command, `spin 90`, which means "turn the thing at your fingertips by 90 degrees." The large model still only handles the abstract, high-level plan.

Funny enough, we also tried tossing a ball back and forth between two hands. We assumed something that dynamic would surely need a small model. Pure planning did it.

## What did this system cost?

Far less than we expected. From the analytical part to the small model, it took around 34 hours in total, and no more model usage than two Claude Pro plans (no more than 25 RMB when prorated over 34 hours). That is far below the cost of earlier routes such as VLAs, WAMs, and foundation skills. And every experiment ran on a single laptop with an RTX 4060.

I do have one honest feeling to share, though. The research process was not beautiful. It was, frankly, very much engineering. There was none of that joy when you finally see one insight and the whole problem falls apart. But the truth is, it brought a level of efficiency that was hard to imagine before. It used to take weeks of collecting data to teach a robot a few things. Now, in around 34 hours, we can build a single system that does a hundred kinds of tasks.

## How else can we look at this?

**1. Building the pipeline is itself a kind of continual learning.** Adding task after task and changing the code again and again, as described above, was really a learning process. Every time we changed the lower layer, we re-ran the hard old tasks to avoid catastrophic forgetting. Perhaps thanks to the well-structured RobotLang, we rarely saw the kind of forgetting that neural networks have. Seen this way, it is also an efficient form of continual learning, except that what it learned is written in lines of code we can read. The interpretability problem that many people care about seems to get solved along the way.

On hard tasks, the LLM often doesn't succeed right away either. But let it remember how it failed, let it keep trying, and it learns quickly. The one I remember best is picking up a bolt lying flat and standing it on its head. The thin shaft lay against the table, and the fingers just couldn't get a firm hold. The model started over 9 times by its own choice, changing fingers, angles, and force, and finally thought of using both hands together. It worked. Nobody told it what to do at any point. With that experience, it can sometimes succeed on the very first try in a new layout.

<div class="post-demos is-two">
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/not-either-or/bolt-a.webp" src="/blog/assets/not-either-or/bolt-a.mp4"></video>
      <figcaption>New layout 1, first try <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/not-either-or/bolt-b.webp" src="/blog/assets/not-either-or/bolt-b.mp4"></video>
      <figcaption>New layout 2, first try <span class="post-tag is-sim">1×</span></figcaption>
    </figure>
  </div>
</div>

**2. Structure: good or bad?** By structure we roughly mean writing out, in code, rules, or physical models, how a task is broken down and how each step is done, instead of leaving all of it for a neural network to learn. In the past few years, most people believed in the [bitter lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html): bring in physical priors or structure, and sooner or later they will hold back generality. We also said in an earlier post that VLA/WAM learning should be very restrained about adding priors. Now some people are starting to see it differently. Maybe structured methods failed to be general not because structure is wrong, but because people have limited time and energy, and could never finish writing it all. Looked at another way, a neural network is also an abstract summary of all kinds of structures.

Years ago, the believers in scaling worked hard to convince traditional researchers that with enough data and size, things would become general. Now it seems to have turned around: scale up the structure, and it may become general too. Let's call it structure scaling for now. Of course, this is only an early trend for now. How it turns out, we will have to wait and see. Perhaps the two sides were never opposed. They just need to lend each other a hand at the right moment.

**3. How this relates to Heuristic Learning.** [HL](https://trinkle23897.github.io/beating-neural-nets/) has been getting a lot of attention these days, and at heart it is very close to what we do. Both follow the idea of code as anything, which means using code, rather than neural networks all the way through, to build all kinds of abilities. The results of HL are truly impressive, and we learned a lot from them. The two just put their weight in different places. HL is more about having a large model write a complete piece of code for a given task, while we care more about building up skills, adding common motions to RobotLang one by one. As the chart above shows, once there were 14 skills, the next 75 tasks could be done simply by combining them.

For robots, we don't think it is necessary to have a large model write brand-new code within seconds every time a task comes along. With skills already built up, the model only needs to plan discrete, readable spatial goals within seconds, which is also easier and more forgiving. If a goal is off by a few millimeters, the lower layer can still cover for it. If one symbol in the code is wrong, the robot may simply fly off. To put it simply: one way is to have the model build a new car from scratch every time. The other is to build a good car first, and then let the model just hold the steering wheel. Also, take a system like a drone, which needs control at over a thousand hertz just to keep itself stable. Even if everyone believes the speed of large models still has a lot of room to improve, I still don't think it is very feasible to have them write code in real time or directly output high-frequency low-level commands. A layered architecture is perhaps more realistic, and judging from the results so far, it is also enough.

## What is still unsolved?

**1. Thinking time.** This depends a lot on how fast the large model responds. Even after we worked on efficiency, a harder task can still take tens of seconds, sometimes minutes, of thinking. It is worth saying that apart from trying Skydive on the first 3 tasks, we used only Claude from then on, and haven't made use of Skydive's faster responses yet. There was no way around it: GPT is too guarded about robot experiments. We believe this will get faster as models improve. Also, since we only hand the high-level spatial plan to the LLM, we don't ask too much of its reasoning. That may help loosen the hold that company O and company A have here.

**2. Perceiving the environment.** This pipeline relies on accurate perception. Indoors, a few more cameras can handle it. Outdoors, in unstructured places, there are surely many problems left to solve. With AI writing code to help, I wonder where the ceiling of unstructured perception is now.

**3. Sim-to-real.** Will it work on a real robot? When we tested SuperServo on arms with grippers, people asked us the same thing. Our experience then was that this approach is fairly dependable, and moving to the real robot was not as hard as we had imagined. The real-robot experiments below took only one or two days of daytime work, and most of that went into wrestling with GPT's safeguards around real robots. But a dexterous hand has so many more contacts. How it will really go, we still have to try.

<div class="post-demos is-two">
  <div class="post-demos-grid">
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cups.webp" src="/blog/assets/after-skydive/real-cups.mp4"></video>
      <figcaption>Cup shuffle <span class="post-tag is-hand">Human 3×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media only-light" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube-light.webp" src="/blog/assets/after-skydive/real-cube-light.mp4"></video>
      <video class="post-media only-dark" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-cube.webp" src="/blog/assets/after-skydive/real-cube.mp4"></video>
      <figcaption>Turn one cube layer <span class="post-tag">Real 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-tennis.webp" src="/blog/assets/after-skydive/real-tennis.mp4"></video>
      <figcaption>Tennis ball into a tube <span class="post-tag">Real 1×</span></figcaption>
    </figure>
    <figure class="post-demo">
      <video class="post-media" data-autoplay muted loop playsinline preload="none" width="720" height="406" poster="/blog/assets/after-skydive/real-flower.webp" src="/blog/assets/after-skydive/real-flower.mp4"></video>
      <figcaption>Move a flower into a glass <span class="post-tag">Real 1×</span></figcaption>
    </figure>
  </div>
</div>

**4. Prompt engineering.** Some tasks still depend on how detailed the prompt is. For example, roughly how heavy a cola can is, or which side of a crank is easier to grip. To people this is common sense, but how much of it should we tell the model? We haven't figured that out yet. Maybe, as LLMs keep improving, this will become less and less of a worry.

**5. The motion still looks mechanical.** The movements still feel a bit robotic. I think better trajectory optimization should improve this further, or we could bring in a small model.

## Closing thoughts

After all this, we look back at the question from the start, which route everything will converge to, and maybe there is no need to agonize over it at all. Without the large model, someone has to think everything through again for each new task, and zero-shot is hard to reach. Without classical motion control, the robot can't reliably carry a long task through to its goal, and high efficiency is hard to reach. Without the small model, we might still be stuck at spinning a pen. At least today, it doesn't have to be either/or. Put them together in layers, in a way that fits, and it can be reliably put to real use.

Looking back, so many unbelievable things happened in 2026. 2027 probably won't be quiet either. New technology will come, and some things people have deeply believed for a hundred years may change one morning when we wake up. Where is the limit of LLM reasoning and speed? Could innovation itself be something with patterns, something that can be learned? What breakthroughs will AI for Science bring? Will humanity get to take one more step toward the edges of the universe and of philosophy? And where will people find the meaning of life in the future? We don't have answers to any of these yet. I suppose we all carry some hope, and a little fear. Still, as the saying goes, "[<em>We can only see a short distance ahead, but we can see plenty there that needs to be done.</em>](https://doi.org/10.1093/mind/LIX.236.433)"

"[<em>It was the best of times, it was the worst of times.</em>](https://www.gutenberg.org/files/98/98-h/98-h.htm)" When change comes, it's hard not to feel anxious. In the new year, may we keep [**thinking deeply, innovating boldly, and building robots that are smarter and warmer.**](http://marslab.tech)

Thanks to [Mengfei Zhao](https://murphyzhao.com/) and [Meng Wang](https://scholar.google.com/citations?user=Lu7YFHsAAAAJ&hl=en) for the discussions. The route that works in the end will probably come from everyone's ideas bumping into each other. These are just some of our immature thoughts, and we would love to hear yours.
