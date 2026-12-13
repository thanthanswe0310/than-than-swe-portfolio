---
title: "Designing a 60 Hz Real-Time Sensor ML Pipeline with TimescaleDB, FastAPI, and WebSockets"
description: "Architectural lessons from streaming 50 Hz IMU/FSR sensor data into TimescaleDB, running a Multi-Scale 1D-CNN, and serving sub-millisecond cached predictions over WebSockets."
pubDate: 2026-09-18
tags: ["MLOps", "Time-Series ML", "FastAPI", "TimescaleDB"]
readingTime: "6 min read"
draft: false
---

Deploying a deep learning model on static batch datasets is very different from serving predictions at **60 Hz** on live physical sensor streams. When building a 3D Real-Time Location System (RTLS) combining 9-axis IMU, 16-channel insole FSR sensors, and UWB beacons, latency budgets and data cleanliness quickly become first-class engineering constraints.

Here are the four architectural patterns that made the biggest difference in production.

## 1. Treat Signal Filtering as Part of the Data Contract

Raw 50 Hz wearable sensor streams contain high-frequency mechanical noise that can easily fool a neural network trained on clean lab traces. Rather than pushing raw samples straight into inference, we standardized preprocessing with a **5 Hz Butterworth low-pass filter** (`scipy.signal`) and deterministic sliding-window feature extraction:

```python
from scipy.signal import butter, filtfilt
import numpy as np


def lowpass_filter(signal: np.ndarray, cutoff_hz: float = 5.0, fs_hz: float = 50.0, order: int = 4) -> np.ndarray:
    nyquist = 0.5 * fs_hz
    normal_cutoff = cutoff_hz / nyquist
    b, a = butter(order, normal_cutoff, btype="low", analog=False)
    return filtfilt(b, a, signal, axis=0)
```

Keeping the exact same preprocessing module shared between offline training (pulling historical windows from **TimescaleDB**) and online serving eliminates training-serving skew.

## 2. Use TimescaleDB Hypertables for Time-Series Replay & Auditing

Sensor fusion bugs are almost impossible to diagnose without exact time-ordered replay. Storing 50 Hz telemetry in **TimescaleDB** hypertables gives you standard PostgreSQL tooling plus time-bucket queries, fast range scans, and clean retention policies—making it easy to pull labeled segments for retraining our **Multi-Scale Residual 1D-CNN with SE Attention**.

## 3. Separate Async I/O from Model Inference

To keep **FastAPI** responsive at 60 Hz while pushing updates over **WebSockets**:

* Keep the WebSocket broadcast loop non-blocking with `asyncio`.
* Pre-warm the TensorFlow/Keras graph at startup so the first real-time client never pays cold-start compilation overhead.
* Cache recent computed states and feature windows in memory to achieve **< 1 ms cached responses** for dashboard subscribers.

## 4. Containerize Behind Nginx Early

Running the FastAPI/Uvicorn workers behind **Nginx** in **Docker Compose** from day one ensures WebSocket upgrade headers, health checks, and worker restarts behave identically on a local workstation and in production.

> **Takeaway:** In real-time ML systems, model accuracy only matters if your data pipeline, signal conditioning, and async serving layer can keep up with physical time.
