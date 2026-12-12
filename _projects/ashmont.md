---
layout: page
title: Bus transfers at Ashmont
subtitle: Robust bus timetable optimization
course: MIT · Optimization methods
period: Fall 2026
category: recent
order: 2
description: Could six changes to the Route 215 timetable shorten waits for riders transferring from Routes 22 and 23?
---

At Ashmont, a bus that arrives a few minutes late can leave a passenger waiting for the next Route 215 departure toward Quincy Center. Alex Lim, Luran Wang and I studied whether changing six departure times could shorten waits without adding service.

[Watch the final project presentation on YouTube](https://www.youtube.com/watch?v=oJEc_wThYi8)

## Designing for delays

I prepared a comparison of scheduled arrivals, route-wide delays and historical arrival patterns. Our team formulated deterministic and robust mixed-integer linear programs in Julia using JuMP and HiGHS. We checked the solutions against all 71,673 timetables that satisfied the operating constraints.

## Who waited longer?

On five held-out weekdays, the timetable based on historical arrivals lowered the mean modeled wait from **15.65 to 14.90 minutes**. Yet more than half the transfers saw no improvement. Eight of 205 transfer opportunities missed a connection and incurred an extra 28 or 32 minutes.

<figure class="waits">
  <figcaption>Change in modeled wait relative to the published timetable</figcaption>
  <div aria-hidden="true"><span></span><span></span><span></span></div>
  <ul>
    <li><strong>93</strong> shorter</li>
    <li><strong>13</strong> unchanged</li>
    <li><strong>99</strong> longer</li>
  </ul>
</figure>

The comparison counted each incoming trip equally and allowed three minutes to walk and board. One arrival time was imputed. Actual passenger counts could change the ranking of the timetables.

[Team repository and results](https://github.com/limyushengalexander/Improving-Ashmont-Bus-Schedule)
