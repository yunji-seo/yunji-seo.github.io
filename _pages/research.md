---
layout: default
title: Research
description: Research on travel behavior, public transit, mobility measurement and automated driving at MIT, Yonsei University and UC Berkeley.
permalink: /research/
nav: true
nav_order: 2
section: research
---

<h1>Research</h1>
{% assign studies = site.research | sort: 'order' %}
{% for item in studies %}{% include study.liquid %}{% endfor %}
