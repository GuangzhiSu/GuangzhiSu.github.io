---
layout: page
permalink: /blog/
title: blog
description: Technical write-ups on AI, spatial computing, and the products I find interesting.
nav: true
nav_order: 6
---

{% comment %}
  Lists posts marked `article: true`. Short life-update posts are not shown here.
{% endcomment %}
{% assign articles = site.posts | where: "article", true %}

<div class="blog-list">
  {% if articles.size > 0 %}
    {% for post in articles %}
      <a class="blog-card" href="{{ post.url | relative_url }}">
        {% if post.thumbnail %}
          <div class="blog-card-img">
            <img src="{{ post.thumbnail | relative_url }}" alt="{{ post.title }}" loading="lazy">
          </div>
        {% endif %}
        <div class="blog-card-body">
          <div class="blog-card-meta">
            {{ post.date | date: '%B %-d, %Y' }}
            {% if post.read_time %}· {{ post.read_time }}{% endif %}
          </div>
          <h2 class="blog-card-title">{{ post.title }}</h2>
          {% if post.description %}<p class="blog-card-desc">{{ post.description }}</p>{% endif %}
          {% if post.tags.size > 0 %}
            <div class="project-tags">
              {% for tag in post.tags %}<span class="project-tag">{{ tag }}</span>{% endfor %}
            </div>
          {% endif %}
          <span class="blog-card-more">Read article <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </a>
    {% endfor %}
  {% else %}
    <p>No posts yet. Check back soon.</p>
  {% endif %}
</div>
