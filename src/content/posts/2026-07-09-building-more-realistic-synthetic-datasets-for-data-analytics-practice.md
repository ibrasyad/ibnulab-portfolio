---
title: "GroceryLab: A Synthetic Retail Data Simulator"
publishedAt: 2026-07-09
updatedAt: 2026-12-16
description: A browser-based simulator for generating connected synthetic grocery datasets, with configurable business scenarios, analytics comparisons, and SQL-ready CSV exports.
tags:
  - Project
  - Portfolio
  - Python
  - Rust
  - WebAssembly
  - Data Generation
  - Analytics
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
coverAlt: "GroceryLab synthetic retail data simulator"
featured: true
---

# GroceryLab: A Synthetic Retail Data Simulator

Finding a useful dataset for analytics practice is harder than it sounds. Many public datasets are reused across tutorials and student projects, while simple random generators often create rows that look plausible individually but don't reflect how a business actually operates.

I started this project to make more realistic, connected data available for learning SQL, analytics, and business intelligence. It has since grown into **GroceryLab**, a browser-based simulator where the data can be configured, generated, explored, and exported.

<p class="project-links"><a href="https://sim.ibnulab.com/">Open GroceryLab ↗</a> · <a href="https://github.com/ibrasyad/grocerylab-simulator">Browse the source code ↗</a></p>

## What it does

GroceryLab models a simulated grocery and retail business rather than generating unrelated random values. Its configuration lets you adjust customer personas, shopping habits, seasonal demand, marketing events, and catalog behavior.

The current release includes six built-in scenarios:

- A 90-day steady-state baseline
- Weekend Family Supermarket Rush
- Healthy Living & Organic Wave
- Student & Young Professional Quick-Bites
- Cafe & Restaurant Daily Restock
- Holiday Harvest Surge

Each scenario can be explored through an analytics dashboard. It compares generated results with a horizon-matched baseline across measures such as GMV, orders, average order value, conversion rate, category mix, and top-selling products.

## From simulation to analysis

The simulator exports a ZIP containing five related CSV tables:

- `user.csv` — customer records
- `funnel.csv` — customer funnel and activity
- `transaction.csv` — transaction-level records
- `transaction_item.csv` — products within each transaction
- `catalog.csv` — product catalog

The export also includes the active simulation configuration and a SQL starter guide. The tables are designed to be joined and explored together, supporting exercises such as customer segmentation, basket analysis, funnel analysis, and dashboard development.

All generated records are synthetic. They are designed for practice and experimentation, not as a representation of real customer activity.

## How it is built

The application runs in the browser. Its simulation engine uses Rust compiled to WebAssembly, with a TypeScript implementation available as a fallback. A Web Worker keeps simulation work off the main interface thread.

The configuration is maintained as YAML, so scenarios and business rules can be adjusted without rewriting the interface. The project combines a React and TypeScript web app with a Rust/Wasm engine and a client-side export workflow.

## Current state and next steps

GroceryLab reached its **v1.0.0** release in November 2026. The release includes six scenarios, configurable simulation settings, baseline comparisons, SQL-ready exports, and automated checks for consistency between the Rust/Wasm and TypeScript engines.

There is still room to expand the simulator. Future work can explore additional business domains, richer behavior models, and more scenarios. For now, the focus is on making the grocery dataset useful, understandable, and easy to take into a learner's own SQL or BI environment.

If you teach analytics, build data products, or use synthetic datasets in your work, I'd be glad to hear what would make this kind of resource more useful.

## Explore more projects

- [Gold Price Tracker](/writing/2025-11-20-gold-price-tracker/) — a Python data pipeline that collects and organizes historical gold prices.
- [Customer Growth through Profiling](/writing/2025-10-06-customer-growth-through-profiling/) — customer segmentation and growth analysis using a public ecommerce dataset.
- [Passenger Satisfaction Analysis](/writing/2025-10-06-passenger-satisfaction-analysis/) — using survey data and clustering to identify service-improvement priorities.
