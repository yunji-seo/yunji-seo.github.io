---
layout: page
title: Matching vehicle trajectories to lanes on I-680
lab: California PATH, UC Berkeley
role: Student research assistant
period: Apr – Aug 2025
credit: Advisor
mentor: Dr. Peggy Wang
description: When GPS points matched more than one lane, I used lane connections and timing to narrow down which vehicle was directly ahead.
order: 5
---

When two lanes run close together, a GPS point can plausibly belong to either one. Assigning the point to the wrong lane can change which vehicle appears to be directly ahead.

## Identifying vehicles in the same lane

I worked on the Contra Costa Transportation Authority’s Automated Driving Systems Demonstration Project at California Partners for Advanced Transportation Technology (PATH). I matched vehicle trajectories to lane-level maps along I-680 and wrote rules that used lane connectivity and the timing of successive observations to resolve ambiguous matches.

The resulting files contained **434,547 timestamped records**. For the team’s time-to-collision (TTC) analysis, the lane assignments helped identify which vehicle could have been directly ahead of another at a given time.
