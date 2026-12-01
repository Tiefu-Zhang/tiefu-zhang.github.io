---
title: Academic background
permalink: /background/
---
<div class="heading-with-action"><div><p class="eyebrow">Background & service</p><h1>Academic background</h1></div><button class="button secondary print-page" type="button" hidden>Print this page</button></div>
<p class="page-lead">My work connects language education research, university teaching, and service to the academic community.</p>
<div class="section-links" role="navigation" aria-label="Background page sections"><a href="#appointments-heading">Appointments</a><a href="#education-heading">Education</a><a href="#awards-heading">Awards</a><a href="#service-heading">Service</a></div>
<section aria-labelledby="appointments-heading">
<h2 id="appointments-heading">Academic appointments</h2>
{% for position in site.data.career %}
<div class="background-entry timeline-entry"><div class="entry-label"><span>{{ position.start }}</span><span>– {{ position.end }}</span></div><div><h3>{{ position.role }}</h3>{% if position.unit %}<p>{{ position.unit }}</p>{% endif %}<p>{{ position.institution }}</p><p class="entry-location">{{ position.location }}</p>{% if position.detail %}<p class="entry-detail">{{ position.detail }}</p>{% endif %}</div></div>
{% endfor %}
</section>
<section class="cv-section" aria-labelledby="visiting-heading"><h2 id="visiting-heading">Visiting appointments</h2>{% for visit in site.data.visiting %}<div class="background-entry"><div class="entry-label">{{ visit.period }}</div><div><h3>{{ visit.role }}</h3><p>{{ visit.unit }}</p><p>{{ visit.institution }}</p><p class="entry-detail">{{ visit.detail }}</p></div></div>{% endfor %}</section>
<section aria-labelledby="education-heading">
<h2 id="education-heading">Education</h2>
{% for qualification in site.data.education %}
<div class="background-entry"><div class="entry-label">{{ qualification.period }}</div><div><h3>{{ qualification.degree }}</h3><p>{{ qualification.institution }}</p>{% if qualification.detail %}<p>{{ qualification.detail }}</p>{% endif %}</div></div>
{% endfor %}
</section>
<section class="cv-section" aria-labelledby="awards-heading"><h2 id="awards-heading">Selected awards & fellowships</h2>{% for award in site.data.awards %}<div class="background-entry"><div class="entry-label">{{ award.period }}</div><div><h3>{{ award.name }}</h3>{% if award.institution %}<p>{{ award.institution }}</p>{% endif %}</div></div>{% endfor %}</section>
<section class="academic-service" aria-labelledby="service-heading">
<h2 id="service-heading">Academic service</h2>
{% for group in site.data.service %}
<section class="service-group">{% if group.collapsible %}<details class="profile-details"><summary>{{ group.title }}</summary>{% else %}<h3>{{ group.title }}</h3>{% endif %}<ul class="service-list">{% for item in group.items %}<li><h4{% if item.lang %} lang="{{ item.lang }}"{% endif %}>{% if item.journal %}<em>{{ item.name }}</em>{% else %}{{ item.name }}{% endif %}</h4><p{% if item.status == 'incoming' %} class="incoming-appointment"{% endif %}>{{ item.detail }}</p></li>{% endfor %}</ul>{% if group.collapsible %}</details>{% endif %}</section>
{% endfor %}
</section>
<section class="cv-section"><h2>Earlier professional experience</h2><div class="background-entry"><div class="entry-label">2007–2011</div><div><h3>Finance Officer; Senior Client Relations Manager</h3><p>Southern Group Industries Pty Ltd</p><p>Sydney, Australia</p></div></div></section>
<section class="cv-section"><h2>Languages</h2><p>Chinese (native), English (fluent), and Thai (elementary).</p></section>
<p class="background-note">Find my professional profile and updates on <a href="{{ site.author.linkedin }}" target="_blank" rel="noopener noreferrer">LinkedIn</a>. See my <a href="{{ '/teaching/' | relative_url }}">teaching</a> and <a href="{{ '/publications/' | relative_url }}">selected publications</a> for more about my work.</p>
