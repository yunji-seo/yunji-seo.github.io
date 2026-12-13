---
layout: page
title: Residential location and walking for transportation
subtitle: Residential county type and walking for transportation
course: MIT · 1.010B Causal Inference for Data Analysis
period: Fall 2026
category: recent
order: 3
description: Can a national survey tell us whether living in a central county makes people more likely to walk for transportation?
---

People who like to walk may choose neighborhoods where walking is convenient. That makes it difficult to separate the influence of place from the preferences of the people who live there.

## What the survey can tell us

I analyzed responses from 14,017 adults in large central and fringe metropolitan counties in the 2022 National Health Interview Survey. The outcome was any walking for transportation in the previous seven days, including walks to and from transit.

Before adjustment, the survey-weighted share who reported walking was 23.56% in central counties and 14.30% in fringe counties, a difference of **9.26 percentage points**.

In my original causal diagram, unobserved walking preferences could affect both county choice and walking. The available covariates could not identify the causal effect under that graph.

## What changes under an additional assumption?

Under an additional assumption that prior walking preferences did not influence county choice, I standardized predictions from a survey-weighted logistic regression adjusting for age, sex and education. The estimated probability was **8.78 percentage points higher** in central counties (95% CI, 6.84 to 10.72).

Among the 13,700 adults with complete data on the additional measures, the estimate changed from 8.63 to 8.57 percentage points when I added leisure walking, body mass index and difficulty walking or climbing stairs. Some of those variables could themselves be affected by residence. The similar estimates leave the self-selection question open.
