---
layout: page
title: Two decades of U.S. transit ridership
lab: JTL Urban Mobility Lab, MIT
role: MIT–UF–NEU Joint Summer Research Camp
period: May – Oct 2026
credit: Mentor
mentor: Dr. Xinyi Wang
description: From 2005 to 2024, how closely did ridership track changes in transit service and local employment within U.S. metropolitan areas?
order: 2
---

Transit agencies and labor statistics describe different geographies. Before comparing ridership with local employment, I needed a consistent definition of a metropolitan area across data sources.

## Building a metropolitan panel

I used unlinked passenger trips from the National Transit Database, so a passenger transferring from a bus to a train counts twice. Where an urbanized area crossed a metropolitan boundary, I assigned boardings in proportion to the land on each side.

I linked the 2005–2024 panel to service records, the American Community Survey and the Quarterly Census of Employment and Wages. The regressions cover 19 years because standard one-year American Community Survey estimates were unavailable for 2020.

## Comparing explanations

I estimated eight models with metropolitan-area and year fixed effects, clustering standard errors by metropolitan area. The samples ranged from 291 to 340 metropolitan areas. I compared models with and without service hours to see how the relationship between employment and ridership changed when I accounted for transit supply.

In the four models that included service, a 1% increase in vehicle revenue hours was associated with **0.93% to 0.95% more boardings**. Agencies may also adjust service in response to demand, which makes it difficult to isolate the effect of adding service.

I also tested whether ridership varied with the share of local jobs that require working on site. The measure combines the local industry mix with estimates of how much work in each industry can be done from home. Neither model that included this aggregate measure showed a statistically significant association with ridership.
