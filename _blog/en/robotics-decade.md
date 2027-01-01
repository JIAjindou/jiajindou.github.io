---
title: "A Dozen Years of Robotics, Through My Eyes"
date: 2026-12-09 15:41:00 +0800
description: "Hand-tuned control, then perception, then scaling, then AI agents: four big shifts in how we build robot brains, and where I think we should go next."
released: 2026-12-31
origin:
  url: "https://www.xiaohongshu.com/user/profile/627630ff0000000021029888/6b19061000000000040272ba?xsec_token=ABpSCbAUT74cJqehHeLEifj5KH6l5xmV-jCiP7FsO1Bys=&xsec_source=pc_user"
  date: 2026-12-09
  views: 5352   # RedNote views when the post moved here
---

<p class="post-lead">Over the past dozen or so years, the way we build robot "brains" has shifted roughly four times. First we hand-built the control systems. Then vision entered the loop. Then came end-to-end learning on top of big models. And most recently, we've started letting general-purpose AI models give robots their orders directly. My research career caught the tail end of the first era and then lived through the other three. I've wanted to trace this path properly for a while, and to work out which road to take next.</p>

Two quick notes before I start. First, this is about how the mainstream in academia has shifted. New methods haven't wiped out the old ones; some classic methods still run most factory lines today. It's also my own personal view, so it's shaped by the corner of the field I work in.

Second, for robots to show up everywhere in our lives, they need three things at once: **generalization** (handling new tasks and new places), **reliability** (succeeding, and doing it safely) and **efficiency** (working fast, with little delay). So far, I don't think any approach has managed all three.

<ol class="post-eras">
  <li><b>Hand-built</b><span class="post-era-years">c. 2010–2016</span>Reliable and fast, but barely generalizes</li>
  <li><b>Perception</b><span class="post-era-years">c. 2015–2022</span>Vision joins the loop, and robots start to ship</li>
  <li><b>Scaling</b><span class="post-era-years">2023–2026</span>A jump in generalization, but reliability and speed slip</li>
  <li><b>Agentic</b><span class="post-era-years">2026 onward</span>A smarter brain, but weak motor control and even slower</li>
</ol>

## The hand-built era (c. 2010–2016)

<p class="post-epigraph">The most incomprehensible thing about the world is that it is comprehensible.</p>

This era was all about model-based planning and control. Engineers first had to understand the robot and the task inside out. They defined exactly what the robot's "state" was, wrote down its physics with classic mechanics (Newton–Euler or Lagrange), and then designed controllers and planners that came with mathematical guarantees, such as proof that the robot would stay stable. Put simply, humans figured out the world first, then taught it to the machine in math. Robots back then ran on a stack of layers: first work out where you are, then plan, then control.

Working out where you are meant state estimation: using tools like the Kalman filter to blend noisy readings from motion sensors (IMUs), GPS and motion-capture cameras into a good guess of the robot's position. For planning, sampling-based planners grew from RRT into versions that are guaranteed to find the best path given enough time, RRT\*/PRM\* (IJRR, 2011). Methods that optimize a smooth path over time also matured. The one that inspired me most was the minimum-snap trajectory for drones (ICRA, 2011). For control, the go-to tools were MPC plus a family of modern control methods: sliding mode, backstepping, DOBC, ADRC and others. Controlling multirotor drones is also where my own PhD started (though by then it was already 2019). To test how they flew under all kinds of disturbances, I crashed countless drones, and rewiring hardware and tuning parameters could eat up a whole month.

In the drone world I know, Vijay Kumar's team at UPenn and Raffaello D'Andrea's team at ETH showed off many jaw-dropping demos, like quadrotors darting through narrow gaps at high speed (IJRR, 2012) and a drone carrying a glass of water without spilling a drop (TED, 2013). That TED talk is probably where countless roboticists first caught the dream.

Back then the field prized math. Stability, convergence, optimality and feasibility usually had to be strictly proven, and a paper without a page or two of theorems had a hard time getting in. But all those guarantees assumed you knew the robot's state clearly and had an accurate model. As soon as the robot or its surroundings got complicated, modeling became very expensive. Model-based methods had one more weakness: they need a clearly defined goal, and for most everyday tasks the goal is hard to write down in math.

Learning-based methods started to show up here, but mostly as helpers for modeling. For example, a Gaussian process might learn the model's errors and pass them to MPC or a planner. The usual recipe was still "learn a model, then let a human design the controller." One work that blew me away was EPFL's robot arm that catches things in mid-air (TRO, 2014). Someone tosses a half-full water bottle, and the arm catches it smoothly every time. The bottle's flight was learned from data by a good old SVR, a classic machine learning method.

## The perception era (c. 2015–2022)

<p class="post-epigraph">Nothing is in the mind that was not first in the senses.</p>

Over time, people saw how much vision mattered, and deep learning began to help robots make decisions directly. After AlexNet (2012), deep networks quickly took over image recognition. SLAM, which lets a robot build a map while tracking where it is on it, was mostly mature before 2020. Open-source systems like VINS-Mono (TRO, 2018) made camera- and lidar-based positioning good enough to put all kinds of robots into real use. Products followed: Waymo robotaxis, DJI drones and all sorts of robot vacuums.

Vision made it possible to use robots in far more places, and the field's values changed with it. People became willing to give up some theoretical perfection in return for things that actually work in the real world. Shortcuts, rules of thumb and data-driven parts were slowly accepted, as long as they were robust and could be deployed. And of course, with better job prospects, lots of grad students poured into the area.

From around 2019, I could clearly feel research in China start to value real-robot experiments more. People began to take real-robot demos seriously, and robot labs popped up one after another. In the first three years of my PhD, I helped my co-advisor build four indoor labs.

End-to-end learning, going straight from camera images to robot actions, also began in this era. UC Berkeley and Google started training policies that turn images directly into motor commands (JMLR, 2016). Deep reinforcement learning (deep RL), where robots learn by trial and error, also showed what it could do. OpenAI's robot hand solved a Rubik's cube with one hand (2019), and ETH's four-legged robot ANYmal learned to walk in simulation and then walked on the real robot right away (Science Robotics, 2019). Works like these filled the top robotics journals for a while. Back then, printing a Science Robotics paper in color just to enjoy the gorgeous figures was a treat in itself.

In the end, end-to-end methods settled on a recipe for walking and running that is still widely used today. For handling objects (like grasping and assembly), though, nothing had settled yet. New imitation learning methods kept coming, but they usually had little data and didn't generalize well.

## Scaling (2023–2026)

<p class="post-epigraph">It was the best of times, it was the worst of times.</p>

When GPT took off at the end of 2022, more and more people came to believe that scaling up might be the real answer. Other areas of AI were getting crowded too, so many researchers turned to AI for the physical world, today's "embodied AI," with its eye-popping bubble. Google's RT-1 (RSS, 2023) and RT-2 (CoRL, 2023) showed what lots of real-robot data could do and kicked off the VLA approach: take a vision-language model (VLM) pretrained on internet data and have it output robot actions directly.

Around the same time, two methods that don't need big models, Diffusion Policy (RSS, 2023) and ACT (RSS, 2023), burst onto the scene. They made it reliable and repeatable to teach two-armed robots fine skills from just a few dozen human demos. Ideas like predicting chunks of actions at once and generating actions by gradually removing noise became the baseline for imitation learning today. Then the famous π (RSS, 2025) plugged a generative action module based on flow matching into a VLM, producing smooth, high-rate actions.

In 2025, big tech companies and star startups piled in. For a while, the internet was full of videos of robots folding clothes, tidying tables and making coffee, and the "GPT moment" for robots felt like it was one quarter away. One clear change in this stage: generalization replaced stability and optimality as the thing everyone cared about most. Even when the robots were slow, the occasional surprising, seemingly emergent behavior was enough to upend what people thought they knew.

But the limits began to show. Real-robot data was scarce and uneven in quality. True generalization still hadn't arrived, and on any specific task, these robots were less reliable and slower than the purpose-built systems of the hand-built era. World action models (WAMs) also carried big hopes in this period: the idea was to learn spatial understanding from internet-scale video. With a great story and big names behind it, WAMs were all the rage for a while. It later turned out they do help generalization a little, but they make the robot slower to respond, and in some cases the gains are doubtful. They don't look like the final answer.

Robotics became the center of attention in both academia and industry, and anxiety spread like wildfire. It used to be a pretty good pace to finish one solid robotics paper a year. Now the hot approach changes every month, so you can imagine the stress.

## The agentic era (2026 onward)

<p class="post-epigraph">I know that I know nothing.</p>

In 2026, frontier AI models got much better at reasoning, planning and coding, and especially at working like an agent: trying things, failing and trying again on their own. So more and more people simply let general-purpose models like GPT-6 Astra and Claude act as the robot's policy or overall coordinator. This trend picked up clearly in the second half of the year.

The idea isn't new. It goes back to SayCan (CoRL, 2022) and Code as Policies (ICRA, 2023). What's new is how fast agents have improved. It opens up a possibility: skip collecting real-robot data, first solve how the "brain" understands the physical world, and then do many manipulation tasks zero-shot, from the top down. On top of that, as far as we know publicly, these general models haven't even been trained on robot action data.

But there's no free lunch. First, low-level control is still weak. An evaluation Anthropic released in July found that when a big model directly controls a robot arm's joints, it fully completes LIBERO manipulation tasks at most 5.5% of the time, and the same model can do wildly better or worse on a different robot or control setup. As for directly controlling a dexterous hand, I haven't seen a decent demo yet. Second, it's slow. In the real-robot tests of Agent as Policy (arXiv, 2026), one tabletop task took anywhere from about ten minutes to over half an hour on average, and the robot spent most of that time just sitting there. Not to mention how much all those tokens cost.

To work around these weak spots, the past two months have brought a burst of agent-based ways to control robots. Some use the agent as the high-level planner ("System 2") in a layered system. Some have it sketch a rough path and hand it to a low-level policy. Some have it collect demos of hard tasks to give later learning a head start. Others use it to try to close the loop from the real world to high-quality simulation and back. These efforts are starting to suggest that agents might finally crack open problems that have been stuck for years.

Also, robots aren't chatbots. If a chatbot says something wrong, you just ask again. When a robot fails, someone could get hurt, so even a 90% success rate is nowhere near enough for everyday life. Self-driving cars are a useful comparison. Even though current data says they crash less than human drivers (by about 80%, if I remember right), they only started running at scale, in limited areas of a few cities, in the past two years, twenty years after the DARPA challenges. Beyond the tech itself, there's a lot more to work out.

## Final thoughts

### Is this a good time or a bad time for us?
{: .post-mark}

All the way from classic robotics to today's AI era, anxiety seems to have become this generation's soundtrack: AI will replace scientists, papers will stop mattering, the age of heroes is ending… I don't buy it. We tend to overestimate what a technology does in the short run and underestimate what it does in the long run (Amara's Law).

There's no denying AI has made us far more productive. Writing code and writing papers can go many times faster, and the way research works is bound to change. But good insight, a feel for the physical world (like the instincts you build from crashing a lot of drones), and the taste to present your work well still come from the researcher. The best part of research is that flash when an idea hits. With AI, will those moments come more often? Will the 5% of time Kaiming He talked about, the time you get to enjoy the results, grow bigger? When everyone can tap all of human knowledge at any moment, doesn't everyone get a shot at doing big work?

AI will make some fields disappear, but it will surely create even more new ones. Humans got this far not just by being smart, but by adapting.

### We still need a brand-new approach
{: .post-mark}

Back to the three abilities from the start. The hand-built era had reliability and speed but no generalization. The scaling and agentic eras leapt ahead on generalization, while reliability and speed clearly slipped. We need all three, and no approach gets all three yet. The field is far from settling on a final answer.

A popular view right now says there are two promising paths: mix robot data into training the big foundation models, and keep making those models faster. Only giant labs like OpenAI and Anthropic can do either, so the thinking goes, ordinary researchers are left with nothing to do. It's true that the edge in generalization comes from scale, and it's hard to beat the big labs at that head-on. But the digital world and the physical world are still far apart, and there are plenty of big new ideas left to explore, like layered control that works more like a living body, or even a whole new way of doing robot learning. As Feynman put it: there's plenty of room at the bottom.

I've always felt robots are very different from the digital world, so copying how large language models (LLMs) are trained won't fit well. Robots don't have the mountains of good data LLMs have. But they do have a lot of built-in knowledge LLMs don't, such as the fact that motion is continuous, the deeper structure of physics, and real-time feedback. Of course, you have to add this kind of knowledge sparingly; too much of it, or the wrong mix, can hold back generalization. I think this kind of work should be basic and simple. If you're interested, check out our [ODE Policy](https://ntumars.github.io/ODE/); [MARS Lab](http://marslab.tech) has done a lot of work in this direction.

### A few more thoughts
{: .post-mark}

1. The more anxious the times, the more we should get back to thinking and creating. That's what AI should mean for us. A while ago Prof. Jianfei Yang shared a line from the poet Du Fu with me: "Dig into how things work, and enjoy it; why let fame tie you down?" I love it, so I'm passing it on to you.
2. Be open to every idea, but question and challenge the methods. Do things that are both fun and useful.
3. Pick important problems, keep the method simple, get results that clearly stand out, and present them beautifully.
4. You'll never read every paper or scroll through every post, but the classic ideas are worth taking slowly.
5. Research trends change every year, but every new generation laughing at the last one never goes out of style. What goes around comes around, haha.
6. Paper counts matter less and less, and heavy math is fading too. What sticks with people seems to be only insight, and… "wow, this guy has serious resources."

<p class="post-pull">Finally, I still believe the frontier of science is endless. What is essential is invisible to the eye.</p>
