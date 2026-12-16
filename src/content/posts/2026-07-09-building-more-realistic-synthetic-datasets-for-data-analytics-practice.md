---
title: Building More Realistic Synthetic Datasets for Data Analytics Practice
publishedAt: 2026-07-09
updatedAt: 2026-07-09
description: A work-in-progress framework for generating synthetic business datasets with configurable business rules, beginning with a simulated grocery store for SQL, analytics, dashboards, and BI practice.
tags:
  - Project
  - Portfolio
  - Python
  - Kaggle
category: Project
lang: ""
series: ""
seriesOrder: null
draft: false
pinned: true
comment: true
encrypted: false
password: ""
passwordHint: ""
hideHomeContent: true
alias: ""
permalink: ""
type: project
coverImage: "/images/2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice/pasted-image-1783568863550.png"
coverAlt: "Building More Realistic Synthetic Datasets for Data Analytics Practice"
featured: true
---


# Building More Realistic Synthetic Datasets for Data Analytics Practice

One thing I've learned after several years working in data analytics education is that finding a good dataset is surprisingly difficult.

Students are often asked to complete an analytics project: choose a business problem, analyze the data, build dashboards, and present actionable insights. It's a fantastic exercise because it closely resembles what analysts do in real organizations.

The challenge is finding data that supports that experience.

Many students end up using the same well-known public datasets from platforms like Kaggle or Maven Analytics. Those datasets are excellent learning resources, but after seeing hundreds of student projects, it's common to encounter the same analyses repeatedly.

Another option is using generated datasets. These are useful for practicing SQL, data cleaning, or dashboard creation, but many generators simply produce statistically random values. While technically valid, they often lack the underlying business behaviors that make analysis meaningful.

Real businesses aren't random.

Sales fluctuate with seasons. Customers return at different intervals. Promotions influence purchasing decisions. Some products naturally sell together, while others rarely appear in the same basket. New customers join over time, while existing ones become loyal or stop purchasing altogether.

These patterns are where many interesting analytical questions come from.

## The Idea

Rather than creating a single dataset, I decided to build a dataset generation framework.

The goal is to generate synthetic business datasets that follow configurable business rules instead of relying solely on random number generation.

Instead of asking, "What should this value be?", the framework asks questions like:

- How often should customers return?
- Which products are frequently purchased together?
- How much should weekends affect sales?
- What happens during promotional periods?
- How does customer acquisition change over time?

By combining configurable business rules with controlled randomness, each generated dataset can be different while still exhibiting realistic business behavior.

## The First Dataset

The first dataset generated using this framework is a simulated grocery store.

It currently includes multiple related tables covering different aspects of a retail business:

- Product catalog
- Customer data
- Transactions
- Transaction line items
- Customer funnel and activity data

The tables are designed to be used together, so learners can move beyond isolated exercises and investigate how products, customers, transactions, and activity relate. They provide a foundation for practicing:

- SQL
- Dashboard development
- Exploratory data analysis
- Customer segmentation
- Basket analysis
- ETL pipelines
- Business intelligence projects

All records are synthetic. The goal is to provide connected, business-shaped data for realistic practice without using personal customer records.

## Still a Work in Progress

This is an evolving learning resource, not a finished data product. The current grocery-store scenario is a starting point; the framework and its business rules still need further development.

There are many aspects I'd like to improve, including:

- More sophisticated customer behavior models
- Better seasonality and promotional effects
- Additional retail scenarios
- Improved code structure and configuration

Ultimately, I'd like the framework to support multiple business domains, not just grocery stores, but restaurants, e-commerce, healthcare, finance, and other industries.

## Why I'm Sharing It Now

I believe projects improve much faster when they're shared early.

The grocery dataset is already useful for learning and portfolio projects, but I'm equally interested in feedback on the framework itself. If you've worked with synthetic datasets, teach analytics, or have ideas for making the generated data more realistic, I'd love to hear your thoughts.

This is only the beginning, and I hope to continue expanding both the framework and the datasets it can generate over time.
