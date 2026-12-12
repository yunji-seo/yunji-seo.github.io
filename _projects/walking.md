---
layout: page
title: Residential location and walking
subtitle: Residential county type and walking for transportation
course: MIT · Causal inference
period: Fall 2026
category: recent
order: 3
description: Are adults in central metropolitan counties more likely to walk for transportation, and how much could residential self-selection explain?
---

People who like to walk may choose neighborhoods where walking is convenient. That makes it difficult to separate the influence of place from the preferences of the people who live there.

## What the survey can tell us

I analyzed responses from 14,017 adults in large central and fringe metropolitan counties in the 2022 National Health Interview Survey. The outcome was any walking for transportation in the previous seven days, including walks to and from transit.

In my original causal diagram, unobserved walking preferences could affect both county choice and walking. The available covariates could not identify the causal effect under that graph.

## How sensitive was the estimate?

Under an additional assumption that prior walking preferences did not influence county choice, I standardized predictions from a survey-weighted logistic regression adjusting for age, sex and education. The estimated probability was **8.78 percentage points higher** in central counties (95% CI, 6.84 to 10.72).

Adding leisure walking, body mass index and walking difficulty yielded 8.57 points in a smaller sample. Some of those variables could themselves be affected by residence. The similar estimates leave the self-selection question open.
