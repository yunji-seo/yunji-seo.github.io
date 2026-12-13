---
layout: page
title: Travel behavior in MATSim-NYC
lab: MIT Civil and Environmental Engineering
role: MEng thesis
period: Sep 2026 – present
credit: Advisor
mentor: Prof. Cathy Wu
description: I’m examining whether the model captures how people reach transit and choose among travel modes across New York City.
order: 1
---

My thesis asks whether assumptions about daily travel could change which transit improvements to prioritize in New York City after congestion pricing. I’m starting with the baseline of MATSim-NYC, an agent-based travel model.

## Assessing the baseline

I traced how the baseline assigns activity schedules, represents differences in mode preferences and estimates walking times to and from transit. The model represents 2016 conditions. It assigns daily schedules from the 2010–2011 Regional Household Travel Survey by matching people on home location and occupation.

I also looked at where the model had been checked against observations. In the [published validation study](https://c2smart.engineering.nyu.edu/wp-content/uploads/69A3551747124-Development-Tech-Transfer-Multi-Agent-Virtual-Testbed-.pdf#page=59), eight of the ten subway stations were in Manhattan. The road comparison covered 42 links at 15 locations. A close match in total ridership at these stations could still mask errors elsewhere. Station counts also tell us little about how long passengers walked to get there.

## What I plan to test

My plan is to keep the existing synthetic population and vary one part of the model at a time. For example, would matching on car ownership as well as location and occupation bring the number and timing of trips closer to what people report in travel surveys?

I’m designing separate checks for different predictions. Travel survey records held out of calibration can help test mode shares. Historical traffic counts can help test simulated volumes on individual road segments. I want to know whether an improvement in average error also holds across locations and traveler groups.

Evaluating transit reinvestment options is a longer-term application.
