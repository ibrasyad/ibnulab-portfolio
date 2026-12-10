---
title: Passenger Satisfaction Analysis
published: 2024-11-15
publishedAt: 2024-11-15
updated: ""
description: This was a learning project when I was starting my study as a Data Analyst in 2022.
image: cover passenger.jpg
tags:
  - Project
  - Python
  - Analysis
  - Customer Segmentation
  - K-Means
  - Correlation
category: Project
lang: ""
series: ""
seriesOrder: null
draft: false
pinned: false
comment: true
encrypted: false
password: ""
passwordHint: ""
hideHomeContent: true
alias: ""
permalink: ""
type: project
coverImage: "/images/2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg"
coverAlt: "Passenger Satisfaction Analysis"
---

## Summary

Revo Air passenger satisfaction is declining, and in order to engage more customers, we must improve our service quality. So, we launched a survey to our passengers about their experience flying with us. After the analysis, we found 3 services as our main priority to improve on, namely: Online Boarding, Inflight Entertainment, and Seat Comfort.

## Current Situation

From the survey results, we find out that Revo Air only receives 43% satisfaction level which is pretty concerning for our business. So we have to improve the service to increase satisfaction level to 60% in 2023.

![current situation](/images/2025-10-06-passenger-satisfaction-analysis/current-situation-passenger.webp "Current Situation")

We managed to identify the characteristics of the dissatisfied passengers. They are within the age of 8-38 and 60+ group. They were in the Eco and Eco Plus Class. They were on a personal travel. Both our Member and Non-Member passengers. And that they were on a short-haul flight (Under 1000 Miles). The last part is the one that surprised us. Our initial hypothesis was that the longer the distance the more dissatisfied the passenger will be. The truth is passengers that traveled more than 1500 miles are satisfied with their flight, while passengers that traveled under 1000 miles (short-distance flight) are mostly dissatisfied.

## Result

We analyze the data using 3 methods: EDA, Correlation and Clustering Analysis.

:::grid{columns="3" aspect="16/9" fit="cover"}
![Average Score](/images/2025-10-06-passenger-satisfaction-analysis/average-score.webp "Average Score")

![Correlation Score](/images/2025-10-06-passenger-satisfaction-analysis/correlation-score.webp "Correlation Score")

![Clustering Result](/images/2025-10-06-passenger-satisfaction-analysis/clustering-result.webp "Clustering Result")
:::

From the result shown above, we concluded 2 things:

- We need to focus on 3 services, namely: Online Boarding, Inflight Entertainment, and Seat Comfort.
- We need to focus on the 2nd cluster, which is where the majority of dissatisfied passengers are identified in.

As for our recommendation, you can read more details on our [**Canva Presentation**](https://www.canva.com/design/DAFBZzawX7Y/q30BuRiVnDIE-Xi0Iu4_cQ/view?utm_content=DAFBZzawX7Y&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink).
