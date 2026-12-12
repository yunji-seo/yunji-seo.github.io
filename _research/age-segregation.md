---
layout: page
title: Age segregation in daily mobility
lab: MIT Senseable City Lab Seoul
role: Visiting student
period: May – Aug 2026
credit: Advisor
mentor: Dr. Ambra Amico
description: How much do measures of daily mobility change when the same GPS traces are filtered or reduced to stops?
order: 3
---

A phone can record a long series of points while its owner stays in one place. Treating each fluctuation as movement can inflate estimates of distance and speed. In a study of age segregation in Seoul, I investigated how data preparation affects the measures used to compare daily mobility.

## Comparing the same days

I developed a Python workflow to match GPS traces to home locations and check device consistency. For the same people on the same days, I compared raw traces, filtered traces and sequences of stay points. I examined travel distance, speed and radius of gyration, a measure of how widely someone’s locations are dispersed.

A separate concern is who remains in the sample when a day must include a recorded return home. These checks inform how to interpret mobility patterns before drawing conclusions about isolation. A trajectory alone cannot establish whether someone had social contact.
