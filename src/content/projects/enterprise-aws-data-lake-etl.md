---
title: "Enterprise Multi-Source ETL & AWS Data Lake Platform"
subtitle: "Scalable Python ETL pipelines unifying Oracle SQL, MS SQL, and SAP HANA into an AWS Data Lake (S3, Glue, EMR) powering predictive modeling and real-time Power BI KPIs."
role: "Business Data Analyst (Data Mining & ETL)"
organization: "KBZMS (General Insurance) Company"
period: "Jan 2021 – Dec 2022"
category: "Data Engineering"
featured: true
order: 2
summary: "Engineered scalable Python ETL pipelines consolidating siloed enterprise insurance databases into an AWS Data Lake to enable predictive modeling and real-time executive analytics."
metrics:
  - value: "3 ERP/DBs"
    label: "Oracle, MS SQL & SAP HANA Unified"
  - value: "AWS Lake"
    label: "S3 + Glue + EMR Architecture"
  - value: "Real-Time"
    label: "Power BI Executive Dashboards"
  - value: "End-to-End"
    label: "ETL → Data Mining → KPIs"
stack:
  - "Python"
  - "AWS S3"
  - "AWS Glue"
  - "AWS EMR"
  - "Oracle SQL"
  - "MS SQL"
  - "SAP HANA"
  - "Power BI"
  - "Pandas / NumPy"
githubUrl: "https://github.com/thanthanswe0310/Data-Mining-Data-Analyst-PowerBI-Report"
---

## Problem Statement

Enterprise insurance data was fragmented across three distinct transactional systems—**Oracle SQL**, **Microsoft SQL Server**, and **SAP HANA**—covering policies, claims, customer interactions, sales, and HR operations. Analysts spent significant manual effort reconciling extracts, making cross-functional reporting slow and preventing consistent datasets for predictive modeling.

## Data Lake Architecture

```text
[Oracle SQL]      [MS SQL Server]      [SAP HANA]
     │                  │                  │
     └──────────────────┼──────────────────┘
                        ▼
      [Scalable Python Extraction & Validation Pipelines]
                        │
                        ▼
        [AWS S3 Raw / Curated Data Lake Zones]
                        │
          ┌─────────────┴─────────────┐
          ▼                           ▼
   [AWS Glue Catalog          [AWS EMR Distributed
    & Transformations]         Processing & Prep]
          └─────────────┬─────────────┘
                        ▼
      ┌─────────────────┴─────────────────┐
      ▼                                   ▼
[Statistical Modeling &            [Real-Time Power BI
 Customer Lead Conversion]          Executive Dashboards:
                                    NPS, Sales, HR, Product]
```

## Key Engineering Highlights

### 1. Multi-Source Python ETL Pipelines
* Engineered modular, scalable **Python ETL pipelines** connecting reliably to heterogeneous enterprise databases (**Oracle SQL**, **MS SQL**, and **SAP HANA**).
* Standardized schemas, timestamps, and customer/policy keys before landing structured datasets into **Amazon S3**.

### 2. Cloud Data Lake Transformation (AWS S3, Glue & EMR)
* Leveraged **AWS S3**, **AWS Glue**, and **AWS EMR** to catalog, transform, and aggregate high-volume operational records into analytics-ready layers suitable for downstream ML and BI consumers.
* Separated raw ingestion from curated business tables to improve reproducibility and auditability.

### 3. Predictive Modeling & Executive BI Delivery
* Applied **statistical modeling and data mining** on curated lake datasets to optimize insurance operations and improve customer lead conversion.
* Built and maintained **real-time Power BI executive dashboards** tracking Net Promoter Score (NPS), sales performance, HR metrics, and product-level KPIs.

## Takeaways for Data Engineering at Scale

* **Schema normalization at ingestion** prevents subtle join bugs when merging ERP systems (SAP HANA) with legacy relational databases (Oracle/MS SQL).
* **Decoupling storage (S3) from compute (Glue/EMR)** allowed the same curated datasets to feed both statistical modeling workflows and executive BI dashboards without overloading production transactional databases.

## Related Public Repositories

* [Data-Mining-Data-Analyst-PowerBI-Report](https://github.com/thanthanswe0310/Data-Mining-Data-Analyst-PowerBI-Report) — Data mining, analytics, and Power BI reporting workflows.
* [Insurance-CrossSelling](https://github.com/thanthanswe0310/Insurance-CrossSelling) — Predictive modeling for insurance lead conversion and cross-selling.
* [Insurance-Claim-Prediction](https://github.com/thanthanswe0310/Insurance-Claim-Prediction) — Insurance claims risk modeling and analysis.
