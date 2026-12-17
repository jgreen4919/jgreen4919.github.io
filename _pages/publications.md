---
layout: archive
title: "Selected Publications"
permalink: /publications/
author_profile: true
---

{% if site.author.googlescholar %}
  <div class="wordwrap">You can also find publications on <a href="{{site.author.googlescholar}}">my Google Scholar profile</a>.</div>
{% endif %}

{% include base_path %}

<script src="{{ base_path }}/assets/js/research-map.js"></script>

{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %}
