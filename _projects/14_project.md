---
layout: page
title: Student preferences for an autonomous campus shuttle
description: How did students weigh walking, taking a public bus and requesting a proposed autonomous shuttle for the trip to campus?
course: Yonsei University · Mobility Analysis and Planning
period: Fall 2023
category: mobility
order: 2
img: /assets/folio/14-2.webp
gallery:
  - file: 14-2.jpeg
    caption: Proposed shuttle zones
  - file: 14-3.jpeg
    caption: Proposed interface for requesting a shuttle
  - file: 14-4.jpeg
    caption: Estimated willingness to pay for an hour of in-vehicle time savings, in Korean won
  - file: 14-5.jpeg
    caption: Final multinomial logit estimates for the stated choices, with walking as the reference alternative
---

Students traveling uphill to Yonsei’s Sinchon campus often face a choice between a steep walk and an indirect bus ride. I helped conduct a stated-preference survey of 123 students living in dormitories or off campus. Each scenario asked them to choose among walking, taking a public bus and requesting a proposed autonomous shuttle.

Across the hypothetical choices, students selected the shuttle 49% of the time, walking 38% and the bus 13%. Our team estimated a multinomial logit model in R using travel times, cost, residential area, college and whether students wanted additional shuttle service. We considered students’ reported trust in automated driving during model selection and left it out of the final model.

Students living outside the three named residential areas had higher estimated odds of choosing the shuttle over walking than students in the reference area. The same pattern held for the public bus. The pattern gives us a reason to ask how much of the shuttle’s appeal came from avoiding the uphill walk.

Although students could request a ride, the proposed shuttle followed predefined routes. A fully flexible service might have drawn different choices.

[Presentation (PDF)]({{ '/assets/pdf/proj/14-1.pdf' | relative_url }})
