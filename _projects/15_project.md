---
layout: page
title: Inferring trip purpose from GPS traces
description: Segmenting vehicle trajectories and classifying trips with household travel survey data.
course: Yonsei University · Mobility Data Mining
period: Spring 2024
category: mobility
order: 3
img: /assets/folio/15-2.webp
gallery:
  - file: 15-1.jpeg
    caption: Trip segmentation flowchart
  - file: 15-2.png
    caption: Trip timing by purpose
  - file: 15-3.png
    caption: Estimated trip purposes
---

I separated navigation traces into trips when the date changed or a gap exceeded ten minutes. I used GeoPandas to assign origins and destinations to administrative districts and derived time-of-day features.

I trained a decision tree on household travel survey records to infer purposes such as commuting or returning home. These labels are predictions. The GPS traces contain no direct observation of the traveler’s purpose.

[Analysis notebook (.ipynb)]({{ '/assets/jupyter/15-1.ipynb' | relative_url }})
