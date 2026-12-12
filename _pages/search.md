---
layout: default
title: Search
description: Find research and projects by title, topic, institution or method.
permalink: /search/
sitemap: false
---

<div class="reading">
  <h1>Search</h1>
  <label for="query">Search by title, topic, institution or method</label>
  <input id="query" type="search" placeholder="Try “transit” or “Seoul”" autocomplete="off">
  <p id="count" role="status"></p>
  <ul class="rows" id="matches">
    {% assign studies = site.research | sort: 'order' %}
    {% assign work = site.projects | sort: 'order' %}
    {% assign nav = site.pages | where: 'nav', true %}
    {% assign entries = nav | concat: studies | concat: work %}
    {% for item in entries %}
      <li data-keywords="{{ item.description | escape }} {{ item.lab | escape }} {{ item.course | escape }} {{ item.mentor | escape }} {% if item.collection %}{{ item.content | strip_html | normalize_whitespace | escape }}{% endif %}">
        <a href="{{ item.url | relative_url }}">{{ item.title | escape }}</a>
        <span>{{ item.collection | capitalize }}</span>
      </li>
    {% endfor %}
  </ul>
</div>
<script src="{{ '/assets/folio/search.js' | relative_url }}" defer></script>
