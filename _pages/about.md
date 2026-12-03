---
title: Language Education & Applied Linguistics
permalink: /
description: "Tiefu Zhang is an Assistant Professor of Practice in Language Education at HKUST(GZ), researching second language writing, feedback, teacher education, and EMI."
---
<div class="home-intro">
<p class="eyebrow">Language Education & Applied Linguistics</p>
<h1>Tiefu Zhang</h1>
<p class="intro-lead">I am an Assistant Professor of Practice in Language Education at <a href="https://www.hkust-gz.edu.cn/">HKUST(GZ)</a>.</p>
<p class="intro-text">My research focuses on second language acquisition, classroom assessment and feedback, English-medium instruction in higher education, educational technology, and teacher education.</p>
<p class="intro-text">Previously, I was an Associate Professor of Applied Linguistics and Head of the Institute for Multilingual Practice and Education at the University of Electronic Science and Technology of China (UESTC).</p>
<p class="intro-text">I earned my PhD in Education from the University of Sydney in 2019 and am completing a Master of Data Science at the University of Adelaide, with expected completion in February 2027.</p>
<div class="intro-actions"><a class="text-link" href="{{ '/research/' | relative_url }}">Research</a><a class="text-link" href="{{ '/publications/' | relative_url }}">Publications</a><a class="text-link" href="{{ '/teaching/' | relative_url }}">Teaching</a><a class="text-link" href="{{ site.author.linkedin }}" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div>
</div>
<section class="research-overview" aria-labelledby="research-heading">
<div class="section-heading"><h2 id="research-heading">Research interests</h2><a href="{{ '/research/' | relative_url }}">Research themes</a></div>
<div class="research-grid">
<a class="research-item" href="{{ '/research/#writing' | relative_url }}"><h3>Writing & feedback</h3><p>Second language writing, corrective feedback, and feedback literacy.</p></a>
<a class="research-item" href="{{ '/research/#teachers' | relative_url }}"><h3>Teachers & technology</h3><p>Teacher education, digital literacy, and the role of generative AI.</p></a>
<a class="research-item" href="{{ '/research/#emi' | relative_url }}"><h3>Learning through English</h3><p>English-medium instruction and the experiences of teachers and learners.</p></a>
</div>
</section>
<section class="home-teaching" aria-labelledby="home-teaching-heading"><div class="section-heading"><h2 id="home-teaching-heading">Teaching</h2><a href="{{ '/teaching/' | relative_url }}">Courses & teaching resources</a></div><p>At HKUST(GZ), I teach postgraduate research communication and undergraduate English for university studies. My wider teaching experience includes English writing, academic publishing, and applied linguistics.</p></section>
<section class="recent-work" aria-labelledby="recent-heading">
<div class="section-heading"><h2 id="recent-heading">Recent publications</h2><a href="{{ '/publications/' | relative_url }}">All publications</a></div>
{% assign recent = site.publications | sort: 'date' | reverse %}{% for pub in recent limit:3 %}{% include publication-row.html %}{% endfor %}
</section>
<p class="home-contact">Academic enquiries &nbsp;·&nbsp; <a href="mailto:tiefuzhang@hkust-gz.edu.cn">tiefuzhang@hkust-gz.edu.cn</a></p>
