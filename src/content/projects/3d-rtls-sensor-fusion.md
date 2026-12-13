---
title: "3D Real-Time Location System (RTLS) & 60 Hz Inference Microservice"
subtitle: "Multi-sensor 3D indoor tracking combining 50 Hz TimescaleDB pipelines, Multi-Scale Residual 1D-CNN with SE Attention, 3D Pedestrian Dead Reckoning, and low-latency FastAPI/WebSocket serving."
role: "Senior Machine Learning Engineer"
organization: "Remantek Co., Ltd."
period: "Mar 2026 – Present"
category: "ML & Sensor Fusion"
featured: true
order: 1
summary: "End-to-end 3D (x, y, z) multi-floor indoor positioning system fusing 9-axis IMU, 16-channel FSR insole sensors, and UWB with a 60 Hz containerized FastAPI/WebSocket inference service."
metrics:
  - value: "≤ 2.5m"
    label: "Horizontal Accuracy (E80)"
  - value: "≤ 1.0m"
    label: "Vertical Multi-Floor Accuracy"
  - value: "60 Hz"
    label: "Async FastAPI Inference Rate"
  - value: "< 1 ms"
    label: "Cached Prediction Latency"
stack:
  - "Python"
  - "TensorFlow / Keras"
  - "TimescaleDB"
  - "FastAPI"
  - "WebSockets"
  - "SciPy"
  - "Docker & Nginx"
  - "Sensor Fusion (IMU/FSR/UWB)"
githubUrl: "https://github.com/thanthanswe0310/mqtt-timescaledb-50hz-sensor-template"
---

## Problem Statement

Reliable multi-floor indoor localization in GPS-denied environments is difficult because individual sensors drift or drop out: IMUs accumulate heading/position error over time, while UWB beacons suffer from multipath interference and sparse coverage across floors.

The objective was to architect a production-ready **3D Real-Time Location System (RTLS)** that tracks human movement in `(x, y, z)` coordinates across multiple floors while streaming real-time motion states and locations to live operational dashboards.

## System Architecture

```text
[9-Axis IMU + 16-Ch Piezoelectric FSR + UWB Beacons (50 Hz)]
                            │
                            ▼
         [Python Ingestion + TimescaleDB Hypertables]
                            │
                            ▼
  [Signal Processing: 5 Hz Butterworth Low-Pass Filter (SciPy)]
  [Feature Engineering: 36+ Biomechanical Gait Features (CoP, FSR Ratios)]
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
[Multi-Scale Residual 1D-CNN]     [3D Pedestrian Dead Reckoning]
[+ Squeeze-and-Excitation (SE)]   [Weinberg Stride + 4-Tier Heading]
[7 Human Motion States]           [90° Grid Snap + UWB Drift Fix]
              └─────────────┬─────────────┘
                            ▼
    [FastAPI Async Inference Microservice (Docker + Nginx)]
    [60 Hz Predictions | < 1 ms Cached Responses | WebSockets]
                            │
                            ▼
                  [Live 2D/3D Dashboards]
```

## Key Engineering Highlights

### 1. High-Frequency Time-Series Data Pipeline (50 Hz)
* Engineered Python streaming and storage pipelines backed by **TimescaleDB** to ingest, index, and query 50 Hz synchronized sensor streams from 9-axis IMUs, 16-channel piezoelectric insole Force-Sensitive Resistors (FSR), and UWB modules.
* Applied **5 Hz Butterworth low-pass filtering** via SciPy to attenuate high-frequency mechanical vibration while preserving gait dynamics.
* Extracted **36+ biomechanical features** per window, including Center of Pressure (CoP), forefoot-to-heel force ratios, and left/right gait asymmetry.

### 2. Custom Deep Learning Architecture
* Designed, trained, and deployed a **Multi-Scale Residual 1D-CNN with Squeeze-and-Excitation (SE) attention** in TensorFlow/Keras to capture both fine-grained foot-strike transients and broader stride windows.
* Classified **7 real-time human motion states** (e.g., walking, stair ascent/descent, stationary, turns) to condition downstream localization and altitude updates.

### 3. 3D Pedestrian Dead Reckoning (PDR) & Sensor Fusion
* Implemented personalized **Weinberg stride-length estimation** calibrated from insole and inertial kinematics.
* Built a **4-tier heading fusion** pipeline combining Quaternion orientation, Magnetometer, Gyroscope, and Center-of-Pressure cues, stabilized with **90° corridor grid snapping** and **UWB beacon drift correction**.

### 4. Production Low-Latency Inference Microservice
* Built and containerized an asynchronous **FastAPI** serving layer behind **Nginx** using **Docker / Docker Compose**.
* Delivered **60 Hz async predictions** with **< 1 ms cached responses** and continuous **WebSocket streaming** to real-time 2D monitoring dashboards.

## Outcomes & Impact

| Metric | Production Result |
| :--- | :--- |
| Horizontal Positioning Accuracy (E80) | **≤ 2.5 m** |
| Vertical Multi-Floor Accuracy (E80) | **≤ 1.0 m** |
| Engineered Biomechanical Features | **36+ features** at 50 Hz |
| Real-Time Motion State Classes | **7 states** via Multi-Scale 1D-CNN + SE |
| Microservice Throughput & Cache Latency | **60 Hz async**, **< 1 ms** cached |

## Related Public Repositories

* [mqtt-timescaledb-50hz-sensor-template](https://github.com/thanthanswe0310/mqtt-timescaledb-50hz-sensor-template) — 50 Hz MQTT + TimescaleDB time-series sensor ingestion template.
* [rtls-ekf-cpp-mini](https://github.com/thanthanswe0310/rtls-ekf-cpp-mini) — Extended Kalman Filter (EKF) studies in C++ for RTLS positioning.
* [MLOps_Pipeline_Docker](https://github.com/thanthanswe0310/MLOps_Pipeline_Docker) — Containerized MLOps pipeline template with Docker.
