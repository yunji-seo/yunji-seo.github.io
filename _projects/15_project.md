---
layout: page
title: Inferring trip purpose from GPS traces
description: A decision tree trained on a household travel survey assigned a likely purpose to 6,033 trips recorded by vehicle navigation systems.
course: Yonsei University · Mobility Data Mining
period: Spring 2024
category: mobility
order: 3
img: /assets/folio/15-2.webp
gallery:
  - file: 15-1.jpeg
    caption: Rules for splitting navigation traces into trips
  - file: 15-2.png
    caption: Departure hour by reported trip purpose in the household travel survey
  - file: 15-3.png
    caption: Predicted purposes for 6,033 navigation trips, including 1,980 returns home and 1,342 trips to work
---

Vehicle navigation logs tell us where a trip ended. To infer why someone went there, I used a household travel survey in which travelers reported their trip purposes.

I split the traces at changes of date and gaps longer than ten minutes. This produced 12,993 candidate trips. After filtering on coordinates and duration, 6,033 trips from 210 vehicles remained. I used GeoPandas to assign origins and destinations to administrative districts and derived time-of-day features.

I split 33,873 labeled survey trips into training and evaluation sets, preserving the proportions of the six purposes. On the survey evaluation set, a decision tree with a maximum depth of 11 achieved a weighted F1 score of 0.74 and a macro F1 score of 0.52. The gap reflects how much better the tree classified common purposes such as returning home than some less common ones.

Applied to the navigation trips, the tree classified 32.8% as returns home and 22.2% as trips to work. The logs contain no reported purposes against which to check those predictions.

[Archived analysis notebook (.ipynb, code only)]({{ '/assets/jupyter/15-1.ipynb' | relative_url }})

The input datasets are not included.
