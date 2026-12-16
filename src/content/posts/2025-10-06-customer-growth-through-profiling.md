---
title: Customer Growth through Profiling
published: 2024-11-17
publishedAt: 2024-11-17
updatedAt: 2026-12-13
description: A clustering analysis of the public TheLook Ecommerce dataset, identifying four customer segments and potential growth opportunities.
image: cover profiling.jpg
tags:
  - Project
  - Python
  - Analysis
  - Customer Segmentation
  - K-Means
  - Ecommerce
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
coverImage: "/images/2025-10-06-customer-growth-through-profiling/cover profiling.jpg"
coverAlt: "Customer Growth through Profiling"
---

## Introduction

This project uses the public **TheLook Ecommerce** dataset in BigQuery to explore a common growth challenge: how to understand customer value and retention when new-customer acquisition begins to slow. In the dataset, gross merchandise value (GMV) reached nearly $3 million in 2023—about five times the previous year's figure. Transaction volume and the customer base also grew, but customer acquisition slowed: the dataset showed a 24.43% decline by the end of 2023, with the second half of the year showing a drop of up to 50%. The analysis explores what those patterns can tell us about sustaining growth when new-customer acquisition weakens.

Read the summary below or visit the full report [here](https://docs.google.com/presentation/d/1G_4Q6J5wm3tIFckUGJes5LKb_MupIr_t71eNmy4eQmM/edit?usp=sharing)

## Segmenting the Customer Base

To address this challenge, the analysis focused on understanding customer profile and behavior through segmentation. Four distinct customer groups were identified:

- **VVIP:** This group, representing only 5% of the customer base, contributed a significant 23% of the total GMV. These top spenders are the most valuable customers.
- **Premier:** Comprising 22% of customers, this group had better spending power than average customers and accounted for 38% of the GMV.
- **Majority:** The largest segment, making up 49% of the customer base, contributed 25% of the GMV. This group had high transaction volumes but lower average revenue per user (ARPU).
- **Churned:** These customers, who had not made a purchase in over a year, represented 22% of the customer base and contributed 12% of the GMV.

The segments were identified through clustering using GMV, average revenue per user (ARPU), transaction history, and other behavioral measures. The resulting groups provide a more actionable view of the customer base than overall growth figures alone: they show where value is concentrated and where retention or reactivation strategies might be worth testing.

## Key Findings and Behavioral Insights

The analysis revealed significant behavioral shifts in 2023. The "Majority" group saw a spike in activity and GMV, while the "Churned" group continued to decline. It was hypothesized that a business change in late 2022 or early 2023 might have contributed to these shifts—attracting more activity from the "Majority" while losing interest from the "Churned."

The impact analysis modeled the potential upside of focusing on specific customer groups. Targeting the VVIP and Premier segments was projected to increase GMV by **3.11%**, while engaging the Majority and Churned groups could yield additional increases of **1.27%** and **0.63%**, respectively. These figures are modeled projections from the analysis—not measured results from campaigns that were subsequently implemented.

## Strategic Focus Areas

Given these findings, the analysis recommends a multi-faceted approach to drive growth:

- **Prioritize Top Customers:** Focus on the VVIP and Premier groups to secure a substantial portion of GMV with relatively low effort. These customers are already high spenders, and nurturing their loyalty could yield significant returns.
- **Engage the Majority:** While they contribute less per transaction, the Majority group is large and active. Maintaining their engagement and encouraging incremental spending could provide steady growth.
- **Reactivate Churned Customers:** Though they currently represent a smaller portion of GMV, re-engaging Churned customers could be worthwhile. Even a small percentage of reactivation could lead to a meaningful increase in revenue.

## Conclusion

In conclusion, while TheLook Ecommerce has enjoyed substantial growth, the slowing rate of customer acquisition requires immediate attention. By understanding and segmenting the customer base, the company can implement targeted strategies that not only retain high-value customers but also re-engage those who have lapsed.
