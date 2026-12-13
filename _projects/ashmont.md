---
layout: page
title: Bus transfers at Ashmont
subtitle: Robust bus timetable optimization
course: MIT · 1.C57 Optimization Methods
period: Fall 2026
category: recent
order: 2
description: A revised Route 215 timetable lowered the average modeled wait at Ashmont, yet waits increased for 99 of 205 transfer opportunities.
---

Alex Lim, Luran Wang and I studied whether shifting six Route 215 departures at Ashmont by up to five minutes could shorten waits for riders transferring from Routes 22 and 23 without adding service.

[Watch the final project presentation on YouTube](https://www.youtube.com/watch?v=oJEc_wThYi8)

## Designing for delays

I prepared a comparison of scheduled arrivals, route-wide delays and historical arrival patterns. In the historical scenarios, we kept each day’s pattern of early and late arrivals across 41 incoming trips. The robust model chose a single timetable to minimize the highest average wait across the scenarios.

Our team solved deterministic and robust mixed-integer linear programs in Julia using JuMP and HiGHS. We verified optimality by enumerating all 71,673 timetables that met turnaround and headway constraints.

## Which connections got worse?

On five held-out weekdays, the timetable based on historical arrivals lowered the mean modeled wait from **15.65 to 14.90 minutes**. The timetable optimized for on-time arrivals raised it to **16.32 minutes**.

Under the timetable based on historical arrivals, waits increased for 99 of 205 transfer opportunities. In eight cases, missing a connection added 28 or 32 minutes.

<figure class="waits">
  <figcaption>Change in modeled wait across 205 transfer opportunities over five weekdays, comparing the timetable optimized for historical arrivals with the published schedule.</figcaption>
  <div aria-hidden="true"><span></span><span></span><span></span></div>
  <ul>
    <li><strong>93</strong> shorter</li>
    <li><strong>13</strong> unchanged</li>
    <li><strong>99</strong> longer</li>
  </ul>
</figure>

The comparison counted each incoming trip equally and allowed three minutes to walk and board. One arrival time was imputed. Actual passenger counts could change the ranking of the timetables.

[Team repository and results](https://github.com/limyushengalexander/Improving-Ashmont-Bus-Schedule)
