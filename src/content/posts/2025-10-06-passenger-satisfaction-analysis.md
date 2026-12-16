---
title: Passenger Satisfaction Analysis
description: An analysis of Revo Air passenger survey data, using exploratory analysis, correlation, and clustering to identify dissatisfaction patterns and prioritize service improvements.
publishedAt: 2024-11-15
updatedAt: 2026-12-13
type: project
category: Project
tags:
  - Python
  - Data Analysis
  - Customer Segmentation
  - K-Means
  - Correlation
coverImage: "/images/2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg"
coverAlt: "Passenger satisfaction analysis for Revo Air"
draft: false
pinned: false
featured: false
---



## Overview

Revo Air was facing declining passenger satisfaction and needed to identify where service improvements would have the greatest impact. To better understand the passenger experience, we conducted a survey and analyzed the results.

The analysis combined overall satisfaction measures with service-rating patterns and passenger segments. It highlighted three priority areas: **Online Boarding, Inflight Entertainment, and Seat Comfort**.

## The Current Situation

The survey showed an overall passenger satisfaction level of **43%**. The project set a target of reaching **60% satisfaction in 2023**, making it important to understand which passengers were most dissatisfied and what experiences were contributing to that result.

![Passenger satisfaction overview](/images/2025-10-06-passenger-satisfaction-analysis/current-situation-passenger.webp "Current Situation")

The analysis identified several characteristics among dissatisfied passengers:

- Passengers aged **8–38** and **60+**.
- Passengers travelling in **Economy** and **Economy Plus**.
- Passengers travelling for **personal reasons**.
- Both **members and non-members**.
- Passengers taking **short-haul flights under 1,000 miles**.

The flight-distance finding was particularly interesting. We initially expected longer journeys to be associated with greater dissatisfaction. Instead, passengers travelling more than 1,500 miles were generally satisfied, while dissatisfaction was more common among passengers travelling fewer than 1,000 miles.

## Analysis and Results

We examined the survey data using three methods:

1. **Exploratory Data Analysis (EDA)** to understand the overall patterns.
2. **Correlation analysis** to examine relationships between service ratings.
3. **Clustering analysis** to identify groups of passengers with similar satisfaction patterns.

<div class="markdown-grid markdown-grid--columns-3" aria-label="Passenger satisfaction analysis charts">
  <img src="/images/2025-10-06-passenger-satisfaction-analysis/average-score.webp" alt="Average service scores" loading="lazy" />
  <img src="/images/2025-10-06-passenger-satisfaction-analysis/correlation-score.webp" alt="Correlation between service scores" loading="lazy" />
  <img src="/images/2025-10-06-passenger-satisfaction-analysis/clustering-result.webp" alt="Passenger clustering results" loading="lazy" />
</div>

## Recommendations

The findings point to two practical priorities for service teams. They are recommendations from the survey analysis, rather than evidence that subsequent service changes were implemented:

1. Prioritize improvements to **Online Boarding, Inflight Entertainment, and Seat Comfort**.
2. Focus on the **second passenger cluster**, which contained the majority of the dissatisfied passengers identified in the analysis.

For the full analysis and supporting recommendations, see the [project presentation on Canva](https://www.canva.com/design/DAFBZzawX7Y/q30BuRiVnDIE-Xi0Iu4_cQ/view?utm_content=DAFBZzawX7Y&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink).
