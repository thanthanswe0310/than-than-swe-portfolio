---
title: "Consolidating Oracle, MS SQL, and SAP HANA into an AWS Data Lake with Python and Glue"
description: "Practical data engineering patterns for extracting heterogeneous enterprise ERP and SQL databases into Amazon S3, Glue, and EMR for analytics and ML."
pubDate: 2026-08-05
tags: ["Data Engineering", "AWS", "ETL", "SQL"]
readingTime: "5 min read"
draft: false
---

Enterprise organizations rarely have a single clean database. In insurance and finance, core operations are commonly spread across legacy **Oracle SQL**, **Microsoft SQL Server**, and **SAP HANA** instances—each with its own SQL dialect, timestamp conventions, and update cadence.

When building an **AWS Data Lake (S3, Glue, EMR)** to unify these sources for predictive modeling and real-time Power BI reporting, a few disciplined engineering practices prevent brittle pipelines.

## 1. Land Immutable Raw Snapshots in S3 First

Never transform and overwrite source extracts in place. Landing partitioned raw data into an S3 `raw/` prefix (e.g., `s3://lake/raw/<source>/<table>/dt=YYYY-MM-DD/`) gives you:

* **Full replayability** when business logic or ML feature definitions change.
* **Zero extra load** on production Oracle/SAP HANA servers during debugging.

## 2. Normalize Keys & Schema Metadata Early

Cross-system joins break most often on subtle type mismatches—trailing whitespace in customer IDs, timezone-naive timestamps, or decimal precision differences between SAP HANA and MS SQL.

Enforcing a lightweight schema validation step in Python before writing Parquet files to S3 makes downstream **AWS Glue** crawlers and **EMR** Spark jobs dramatically more reliable:

```python
import pandas as pd


def normalize_keys(df: pd.DataFrame, key_cols: list[str], ts_col: str) -> pd.DataFrame:
    for col in key_cols:
        df[col] = df[col].astype(str).str.strip().str.upper()
    df[ts_col] = pd.to_datetime(df[ts_col], utc=True, errors="coerce")
    return df
```

## 3. Serve Both ML and BI from a Shared Curated Layer

Once **AWS Glue** and **EMR** produce clean, partitioned Parquet tables in the `curated/` zone:

* Data scientists pull consistent historical features for **lead conversion and statistical modeling**.
* Analysts connect **Power BI** to curated aggregates for real-time executive KPIs (NPS, sales, HR, product health).

Both teams work from the exact same source of truth—eliminating conflicting numbers in leadership meetings.
