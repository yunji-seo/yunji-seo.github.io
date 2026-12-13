---
layout: page
title: BikeBalance
subtitle: Bike-share simulation and optimization
course: MIT · 1.125 Architecting and Engineering Software Systems
period: Fall 2026
category: recent
order: 1
description: I built a Streamlit tool to compare bike transfers at 18 Bluebikes stations near MIT using live inventories and forecasts for the next hour.
---

A station with half its docks filled can still run out of bikes during the morning commute. I proposed BikeBalance, selected 18 Bluebikes stations near MIT and built a Streamlit prototype to compare rebalancing plans.

[Watch the BikeBalance demo on YouTube](https://www.youtube.com/watch?v=giENrZGD8PY)

## From inventories to trips

The tool reads live station inventories and estimates hourly demand from past trips at the same time of day, distinguishing weekdays from weekends. I compared three rebalancing strategies against a baseline of leaving bikes in place. A greedy rule and a mixed-integer linear program (MILP) aim to balance station inventories. A local search uses expected pickups and returns to decide which transfers to make.

The simulator links each pickup to its return. If no bike is available at the origin, the corresponding bike never reaches its destination.

<figure class="dashboard">
  <a href="{{ '/assets/folio/bikebalance.jpg' | relative_url }}">
    <img src="{{ '/assets/folio/bikebalance.jpg' | relative_url }}" width="1280" height="900" alt="BikeBalance dashboard mapping proposed bike transfers between stations with surpluses and deficits">
  </a>
  <figcaption>In this live-planning example from November 27, 2026, the arrows show proposed transfers of 12 bikes totaling 5.04 bike-km.</figcaption>
</figure>

## What changed in simulation?

I used August trip histories to plan for demand. At each relocation limit, I compared the strategies over 84 one-hour periods in October, holding the starting inventories fixed across all periods.

With a limit of 12 bikes, demand-aware search averaged **4.82 fewer unmet requests per hour** than the inventory MILP. With a limit of 20, the difference was **7.00**. Demand-aware search did worse in two of the 84 periods at the lower limit and three at the higher one.

The search allowed transfers between more pairs of stations and moved bikes farther in total, on average. The comparison captures differences in both the objective and the moves each strategy could make.

A separate replay using observed starting conditions yielded only four eligible dates for a four-station subset. Demand-aware search and the inventory MILP tied on all four. The fixed-inventory results therefore give us limited evidence about what riders would experience in practice.

OpenAI Codex assisted with implementation, testing, verification and documentation.

[Source code and dashboard guide](https://github.com/yunji-seo/BikeBalance) · [Experiment results](https://github.com/yunji-seo/BikeBalance/blob/main/analysis/final.md)
