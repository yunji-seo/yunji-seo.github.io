---
layout: page
title: Measuring daily mobility in a study of age segregation
lab: MIT Senseable City Lab Seoul
role: Visiting student
period: May – Aug 2026
credit: Advisor
mentor: Dr. Ambra Amico
description: Filtering GPS traces can change both the amount of travel we measure and whose movements we observe.
order: 3
---

A phone can record a long series of points while its owner stays in one place. Treating each fluctuation as movement can inflate estimates of distance and speed. In a study of age segregation in Seoul, I investigated how data preparation affects the measures used to compare daily mobility.

## Comparing the same days

I developed a Python workflow to match GPS traces to home locations and check device consistency. For the same people on the same days, I compared raw traces, filtered traces and sequences of stay points. I examined travel distance, speed and radius of gyration, a measure of how widely someone’s locations are dispersed.

## Who stays in the sample?

In a separate check on one day of data, **7,208 of 14,648 users** remained after all filters were applied. The largest drop came from requiring the last recorded location to be near home. Someone whose phone stopped reporting on the way home could fail that check even if they returned.

If the rule excludes some age groups more often than others, it could change the comparison before we measure any differences in mobility. Even among people who remain in the sample, a trajectory alone cannot establish whether someone had social contact.
