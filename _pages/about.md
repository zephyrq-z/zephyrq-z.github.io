---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<h2 data-zh="个人简介">About Me</h2>

<p class="en">I joined <a href="https://www.nju.edu.cn/">The Software Institute of Nanjing University</a> in 2026 as a PhD student in Software Engineering, advised by Prof. Guoping Rong.</p>
<p class="en">I study how <strong>large language models</strong> can help developers review code. A change in one file can break a caller in another. How can a review agent find the relevant code elsewhere in the repository, catch the defect, and avoid raising false alarms?</p>
<p class="en">Outside of research, I enjoy hiking, swimming, and playing single-player games. Whether I’m on a trail or exploring a game world, I love taking a detour just to see what’s around the next bend.</p>
<p class="zh">我于 2026 年推免至<a href="https://www.nju.edu.cn/">南京大学</a>软件学院，直接攻读软件工程博士学位，师从荣国平教授。</p>
<p class="zh">我研究如何利用<strong>大语言模型辅助代码审查</strong>。例如，开发者修改了一个函数，另一个文件中调用它的代码却可能因此出错。审查智能体怎样才能找到这些关联代码，识别真正的缺陷，同时减少误报？</p>
<p class="zh">科研之外，我喜欢徒步、游泳和玩单机游戏。无论是在山间小径上，还是在游戏世界里，我都喜欢偶尔绕点远路，看看下一个转弯处有什么。</p>

<h2 id="-publications" data-zh="研究成果">Publications</h2>

<div class="publications">
{% bibliography %}
</div>

<h2 id="-education" data-zh="教育背景">Education</h2>

<ul>
  <li><em data-zh="2026 年至今">2026 – present</em><span data-zh="南京大学软件学院 · 软件工程直博生，导师为荣国平教授。">PhD Student in Software Engineering, The Software Institute of Nanjing University. Advisor: Prof. Guoping Rong.</span></li>
  <li><em data-zh="2022 – 2026 年">2022 – 2026</em><span data-zh="东北大学软件学院 · 软件工程学士">Bachelor’s degree in Software Engineering, School of Software, Northeastern University, China.</span></li>
</ul>

<h2 id="internships" data-zh="实习经历">Internships</h2>

<div class="experience">
  <div class="position"><strong data-zh="阿里巴巴集团">Alibaba Group</strong><span data-zh="2025 年 10 月至 2026 年 7 月">Oct 2025 – Jul 2026</span></div>
  <div data-zh="代码平台与智能研发工具部 · 科研实习生">Research Intern, Code Platform &amp; Intelligent R&amp;D Tools</div>
  <p class="zh">我参与了 <a href="https://github.com/alibaba/open-code-review">OpenCodeReview</a> 的研发和开源工作，研究代码仓库上下文和人类反馈对自动化代码审查的影响。</p>
  <p class="en">I helped develop and open-source <a href="https://github.com/alibaba/open-code-review">OpenCodeReview</a> and studied how repository context and human feedback affect automated code review.</p>
</div>
<div class="experience">
  <div class="position"><strong data-zh="东软集团">Neusoft Corporation</strong><span data-zh="2025 年 6 月至 8 月">Jun – Aug 2025</span></div>
  <div data-zh="校企联合项目实训员">University–Industry Joint Project Trainee</div>
  <p data-zh="负责 AI 软件开发与数据库治理。">I worked on AI software development and database governance.</p>
</div>

<h2 id="awards" data-zh="获奖情况">Awards</h2>

<ul class="awards">
{% for award in site.data.awards %}
  <li><time datetime="{{ award.date }}" data-zh="{{ award.date | append: '-01' | date: '%Y 年 %-m 月' }}">{{ award.date | append: '-01' | date: '%b %Y' }}</time><span{% if award.bold %} class="award-bold"{% endif %} data-zh="{{ award.zh | escape }}">{{ award.en | escape }}</span></li>
{% endfor %}
</ul>
