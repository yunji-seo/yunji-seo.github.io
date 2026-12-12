---
layout: default
title: Projects
description: Computational work at MIT, the ITU UMC Data Hackathon and a portfolio of transport planning and design at Yonsei University and UC Berkeley.
permalink: /projects/
nav: true
nav_order: 3
section: projects
display_categories: [recent, mobility, design, archive]
labels: [Computational methods and engineering, Mobility and transportation, Urban design and planning, Additional projects]
---

<h1>Projects</h1>
{% for category in page.display_categories %}
  {% assign items = site.projects | where: 'category', category | sort: 'order' %}
  <section class="group" id="{{ category }}">
    <h2>{{ page.labels[forloop.index0] }}</h2>
    {% if category == 'archive' %}
      <ul class="rows">
        {% for project in items %}
          <li><a href="{{ project.url | relative_url }}">{{ project.title | escape }}</a><span>{{ project.period }}</span></li>
        {% endfor %}
      </ul>
    {% else %}
      <div class="cards {{ category }}">
        {% for project in items %}{% include projects.liquid %}{% endfor %}
      </div>
    {% endif %}
  </section>
{% endfor %}
