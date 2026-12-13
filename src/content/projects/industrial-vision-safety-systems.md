---
title: "Industrial Zone-Based Computer Vision & Smart Construction Safety"
subtitle: "Production PyTorch, YOLOv8, Faster R-CNN, and Pose Estimation pipelines for defect inspection, industrial gasket telemetry, and government-funded construction safety monitoring."
role: "AI Software Engineer & AI Researcher"
organization: "Tricubics · Smart Vision Tech · ConTILab (Chung-Ang Univ.)"
period: "Jul 2023 – Feb 2026"
category: "Computer Vision"
featured: true
order: 3
summary: "Production computer vision systems combining YOLOv8, pose estimation, and customized Faster R-CNN architectures—improving industrial detection accuracy by 8% and automating construction site safety."
metrics:
  - value: "+8%"
    label: "Detection Accuracy Lift (YOLOv8)"
  - value: "Multi-Site"
    label: "NIPA & NIA Smart Construction"
  - value: "Dockerized"
    label: "Optimized PyTorch Inference"
  - value: "Custom"
    label: "Faster R-CNN Loss Telemetry"
stack:
  - "PyTorch"
  - "YOLOv8"
  - "Faster R-CNN"
  - "Pose Estimation"
  - "OpenCV"
  - "Docker"
  - "TensorBoard"
  - "CUDA / GPU"
githubUrl: "https://github.com/thanthanswe0310/DefectCases_ObjectDetection_Faster-RCNN"
---

## Problem Statement

Industrial inspection lines and active construction sites share a common computer vision challenge: off-the-shelf detectors degrade under occlusion, varying lighting, grayscale industrial cameras, and strict spatial rules (e.g., whether a defect lies inside an inspection zone or whether a worker on a ladder is wearing required PPE).

Across industry engineering roles and Korean government-funded research initiatives (**NIPA & NIA**), I built end-to-end vision pipelines tailored for real-time reliability and reproducible deployment.

## Architecture Overview

```text
[Industrial Cameras / Construction Site Feeds / Grayscale Vision Sensors]
                                 │
                                 ▼
         [Scalable Image Preprocessing & Feature Pipelines (OpenCV)]
                                 │
         ┌───────────────────────┼───────────────────────┐
         ▼                       ▼                       ▼
[YOLOv8 + Pose Estimation]  [Custom Faster R-CNN]   [Safety Detectors]
[Zone-Based Defect &        [Grayscale Input Hooks  [PPE, Ladders &
 Product Recognition]        & Step Telemetry]       Scaffolding]
         └───────────────────────┼───────────────────────┘
                                 ▼
     [Spatial Zone Decision Logic & Automated Metric Reporting]
                                 │
                                 ▼
       [Containerized GPU Inference (Docker + TensorBoard)]
```

## Key Engineering Highlights

### 1. Zone-Based Defect Detection & Pose Estimation (+8% Accuracy)
* Designed and deployed **zone-based computer vision architectures** at Tricubics combining **YOLOv8** with **pose estimation** for automated product recognition and defect detection.
* Engineered **spatial zone decision algorithms** to map multi-class detections to line-specific business rules, improving detection accuracy by **8%** across diverse product lines.

### 2. Customized Faster R-CNN & Training Telemetry
* Modified **Faster R-CNN** pipelines at Smart Vision Tech for Industrial Gasket Vision Machines to ingest per-iteration **grayscale image inputs** directly.
* Exported custom per-step loss and diagnostic telemetry into **TensorBoard**, optimized training step time complexity, and automated evaluation metric reporting.

### 3. Government-Funded Smart Construction Safety (NIPA & NIA)
* At **ConTILab (Chung-Ang University)**, developed and optimized computer vision detectors for **Personal Protective Equipment (PPE), ladders, and scaffolding** on active construction sites.
* Built scalable image preprocessing and feature extraction pipelines and collaborated across teams to integrate vision models into production monitoring software.

### 4. Reproducible Containerized Deployment
* Packaged PyTorch and OpenCV inference services inside optimized **Docker** containers for South Korean enterprise clients, ensuring consistent GPU runtime performance from lab prototyping to production deployment.

## Related Public Repositories

* [DefectCases_ObjectDetection_Faster-RCNN](https://github.com/thanthanswe0310/DefectCases_ObjectDetection_Faster-RCNN) — Industrial defect object detection using customized Faster R-CNN.
* [Darknet-YOLOv4-Construction-Portfolio](https://github.com/thanthanswe0310/Darknet-YOLOv4-Construction-Portfolio) — Construction site safety computer vision detection portfolio.
* [UnmannedMachine_HandDetectionInYoloModel](https://github.com/thanthanswe0310/UnmannedMachine_HandDetectionInYoloModel) — Real-time YOLO detection for unmanned industrial systems.
* [Computer-Vision-DataPreprocessing-Training-Collection](https://github.com/thanthanswe0310/Computer-Vision-DataPreprocessing-Training-Collection) — End-to-end computer vision preprocessing and training pipelines.
