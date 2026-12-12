---
layout: page
title: BikeBalance
subtitle: Bike-share simulation and optimization
course: MIT · Software engineering
period: Fall 2026
category: recent
order: 1
description: Can a bike-share operator prevent more failed pickups and returns by planning for the next hour of demand?
---

A station with half its docks filled can still run out of bikes during the morning commute. For my MIT 1.125 project, I built a Streamlit tool to compare rebalancing plans for 18 Bluebikes stations near MIT.

[Watch the BikeBalance demo on YouTube](https://www.youtube.com/watch?v=giENrZGD8PY)

## From inventories to trips

The tool reads live station inventories and estimates hourly demand from past trips at the same time of day, distinguishing weekdays from weekends. I compared a greedy rule, a mixed-integer linear program that targets inventory balance and a local search that anticipates demand.

The simulator links each pickup to its return. If no bike is available at the origin, the corresponding bike never reaches its destination. That changes what the next rider can do.

<figure class="dashboard">
  <a href="{{ '/assets/folio/bikebalance.jpg' | relative_url }}">
    <img src="{{ '/assets/folio/bikebalance.jpg' | relative_url }}" width="1280" height="900" alt="BikeBalance dashboard mapping proposed bike transfers between stations with surpluses and deficits">
  </a>
  <figcaption>A proposed move of 12 bikes across the Cambridge network on November 27, 2026. The dashboard shows simulated shortages for this example.</figcaption>
</figure>

## What changed in simulation?

Across 84 one-hour periods in October, the demand-aware strategy averaged **4.82 fewer unmet requests per hour** than the inventory model with a budget of 12 bikes, and **7.00 fewer** with a budget of 20. It also required more movement and performed worse in some periods.

These experiments held starting inventories fixed. A separate replay using observed starting conditions yielded only four eligible dates for a four-station subset. The two strategies tied on all four. The simulation cannot establish actual gains for riders.

I proposed the project, selected the stations and developed the prototype. OpenAI Codex assisted with implementation, testing, verification and documentation.

[Source code and dashboard guide](https://github.com/yunji-seo/BikeBalance) · [Experiment results](https://github.com/yunji-seo/BikeBalance/blob/main/analysis/final.md)
