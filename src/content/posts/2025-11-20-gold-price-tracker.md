---
title: "Gold Price Tracker: Galeri 24 Data Scraping"
published: 2026-01-28
publishedAt: 2026-01-28
updatedAt: 2026-12-16
description: A Python scraper and scheduled data pipeline that records selected Galeri 24 gold prices in Google Sheets, with an interactive Looker Studio view of the history.
image: screenshot-2025-11-20-145215.png
tags:
  - Portfolio
  - Project
  - Python
  - Data-Scraping
  - Automation
  - ETL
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
coverImage: "/images/2025-11-20-gold-price-tracker/screenshot-2025-11-20-145215.png"
coverAlt: "Gold Price Tracker (Galeri 24 Data Scrapping)"
---

# What is this?

The Gold Price Tracker is a small data-scraping project that collects the listed prices of selected gold brands and weights from the [Galeri 24 website](https://galeri24.co.id/harga-emas). The Python scraper extracts the listed sell and buyback prices, adds UTC and Jakarta-local timestamps, and appends the observations to Google Sheets.

The project started with a practical question: how might historical listed prices help someone understand price movements before making a purchase? I built a small pipeline to collect the observations consistently and make the resulting history easier to explore.

I use noon as the collection time. That's an approximation, not a claim about when Galeri 24 updates its website. The listed online prices are also not guaranteed to match the price offered in a store or at the moment of purchase.

## How the pipeline works

The workflow requests the public price page, parses the selected brand and weight tables, converts the displayed prices into numeric values, and removes duplicate observations before appending new rows to Google Sheets. The scheduled run keeps the history accumulating without requiring manual data entry.

The [Python source code is available on GitHub](https://github.com/ibrasyad/galeri24-mining). The repository includes the scraper and Google Sheets integration; credentials are supplied through an environment variable rather than committed to the code.

## Explore the data

The underlying [Google Sheets dataset](https://docs.google.com/spreadsheets/d/1BCR_IbhFWSIR1faz9UJXItLHSOicaSWofymvDCSuq_E/edit?usp=sharing) is public. I also built a Looker Studio dashboard to make the history easier to explore.

<div class="dashboard-embed" role="region" aria-label="Gold Price Tracker interactive dashboard">
  <iframe
    src="https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/page/p_ncx16zw10d"
    title="Gold Price Tracker — Galeri 24 price history dashboard"
    loading="lazy"
    allowfullscreen
    referrerpolicy="strict-origin-when-cross-origin"
  ></iframe>
</div>

If the dashboard doesn't load in your browser, [open the Gold Price Tracker directly in Looker Studio](https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/page/p_ncx16zw10d).

## What I might improve next

For now, Google Sheets is enough for this experiment. If the dataset grows beyond what is comfortable to manage there, the next step would be moving the storage layer to BigQuery. That would also make it easier to build on the data in Looker Studio.

## Thanks to

Thanks to Galeri 24 for making its pricing information publicly available. I reviewed its robots.txt when building this project. If this activity causes an issue or conflicts with a policy, please contact me.
