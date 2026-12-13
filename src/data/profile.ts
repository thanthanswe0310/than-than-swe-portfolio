export const profile = {
  name: 'Than Than Swe',
  initials: 'TS',
  title: 'Senior Machine Learning & Data Engineer',
  headline:
    'Building real-time sensor fusion (3D RTLS), production deep learning, computer vision, and scalable AWS data pipelines.',
  availability: 'Open to AI/ML & Data Engineering Roles in Canada',
  location: 'Seoul, South Korea → Relocating to Canada',
  email: 'thanthanswe0310@gmail.com',
  github: 'https://github.com/thanthanswe0310',
  linkedin: 'https://www.linkedin.com/in/than-than-swe-0a52a216a/',
  resumePath: '/Than_Than_Swe_Resume.pdf',
  summary:
    'Senior Machine Learning Engineer with 6+ years of experience designing and deploying production AI systems across real-time sensor fusion (3D RTLS), time-series deep learning, computer vision, and scalable data engineering. Proven track record of owning the full ML lifecycle—from signal processing, custom neural network design (1D/2D CNNs, YOLO, Faster R-CNN), and enterprise ETL pipelines to low-latency FastAPI/WebSocket microservices and Dockerized edge-to-cloud deployments.',
};

export const impactMetrics = [
  {
    value: '6+ yrs',
    label: 'Production AI, ML & Data Engineering',
  },
  {
    value: '≤ 2.5m / ≤ 1.0m',
    label: '3D RTLS Multi-Floor Accuracy (E80)',
  },
  {
    value: '60 Hz / < 1ms',
    label: 'Async FastAPI ML Inference & Cache',
  },
  {
    value: '+8%',
    label: 'Industrial CV Detection Accuracy Lift',
  },
];

export const skillGroups = [
  {
    category: 'Machine Learning & Deep Learning',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'Multi-Scale 1D-CNN',
      'Squeeze-and-Excitation (SE) Attention',
      'YOLOv7/v8',
      'Faster R-CNN',
      'RNN',
    ],
  },
  {
    category: 'Data Engineering, Cloud & MLOps',
    skills: [
      'AWS (S3, Glue, EMR, CloudWatch)',
      'TimescaleDB',
      'PostgreSQL',
      'Oracle SQL',
      'MS SQL',
      'SAP HANA',
      'Docker & Docker Compose',
      'Nginx',
      'Linux',
      'Git & CI/CD',
      'TensorBoard',
      'CUDA / GPU',
    ],
  },
  {
    category: 'Computer Vision & Signal Processing',
    skills: [
      'OpenCV',
      'Object Detection & Classification',
      'Pose Estimation',
      'Dlib (HoG)',
      '3D Indoor Positioning (PDR)',
      '9-Axis IMU & FSR Sensor Fusion',
      'UWB Trilateration',
      'Butterworth Filtering (SciPy)',
      'Biomechanical Gait Modeling',
    ],
  },
  {
    category: 'Languages, Backend APIs & Analytics',
    skills: [
      'Python',
      'SQL',
      'C',
      'FastAPI',
      'WebSockets',
      'Asyncio',
      'RESTful APIs',
      'Uvicorn',
      'Pandas',
      'NumPy',
      'Power BI',
      'Tableau',
    ],
  },
];

export const experience = [
  {
    role: 'Senior Machine Learning Engineer',
    company: 'Remantek Co., Ltd.',
    location: 'Seoul, South Korea',
    period: 'Mar 2026 – Present',
    highlights: [
      'Architected an end-to-end 3D Real-Time Location System (RTLS) fusing 9-axis IMU, 16-channel piezoelectric insole sensors (FSR), and UWB for 3D (x, y, z) multi-floor tracking, achieving ≤ 2.5 m horizontal and ≤ 1.0 m vertical accuracy (E80).',
      'Engineered 50 Hz sensor data pipelines in Python and TimescaleDB, applying Butterworth low-pass filtering (5 Hz) and extracting 36+ biomechanical features (Center of Pressure, forefoot-to-heel force ratios, gait asymmetry).',
      'Designed, trained, and deployed a Multi-Scale Residual 1D-CNN with Squeeze-and-Excitation (SE) attention in TensorFlow/Keras to classify 7 real-time human motion states.',
      'Built and containerized a low-latency FastAPI inference microservice with Docker and Nginx, delivering 60 Hz async predictions, < 1 ms cached responses, and live WebSocket streaming.',
    ],
  },
  {
    role: 'Machine Learning & Computer Vision Engineer (Independent Consultant)',
    company: 'Freelance',
    location: 'Seoul, South Korea',
    period: 'May 2025 – Feb 2026',
    highlights: [
      'Designed and delivered end-to-end computer vision pipelines for automated visual inspection and real-time object recognition for South Korean technology clients using PyTorch and OpenCV.',
      'Containerized and optimized deep learning inference workflows using Docker, improving deployment reproducibility and model runtime performance.',
    ],
  },
  {
    role: 'AI Software Engineer',
    company: 'Smart Vision Tech Inc.',
    location: 'Seoul, South Korea',
    period: 'Feb 2025 – Apr 2025',
    highlights: [
      'Customized Faster R-CNN architectures for Industrial Gasket Vision Machines, extracting per-iteration grayscale image inputs and exporting custom training step and loss telemetry to TensorBoard.',
      'Optimized training step time complexity and automated extraction of evaluation metrics into structured reporting pipelines.',
    ],
  },
  {
    role: 'AI Software Engineer',
    company: 'Tricubics',
    location: 'Seoul, South Korea',
    period: 'May 2024 – Jan 2025',
    highlights: [
      'Designed and deployed zone-based computer vision architectures for automated product recognition and defect detection, improving detection accuracy by 8% using YOLOv8 and pose estimation.',
      'Developed multi-class object classification and spatial zone decision algorithms to automate real-time system decision-making across diverse product lines.',
    ],
  },
  {
    role: 'AI Researcher',
    company: 'ConTILab, Chung-Ang University',
    location: 'Seoul, South Korea',
    period: 'Jul 2023 – Apr 2024',
    highlights: [
      'Developed and optimized computer vision models for automated detection of PPE, ladders, and scaffolding on construction sites for Korean government-funded smart construction initiatives (NIPA & NIA).',
      'Built scalable image preprocessing and feature extraction pipelines integrated into production monitoring applications.',
    ],
  },
  {
    role: 'Research Fellow',
    company: 'Ubiquitous Computing & Security Lab, SeoulTech',
    location: 'Seoul, South Korea',
    period: 'Jan 2023 – Jun 2023',
    highlights: [
      'Collaborated on privacy-preserving machine learning methodologies for collaborative anomaly detection in security applications.',
    ],
  },
  {
    role: 'Business Data Analyst (Data Mining & ETL)',
    company: 'KBZMS (General Insurance) Company',
    location: 'Yangon, Myanmar',
    period: 'Jan 2021 – Dec 2022',
    highlights: [
      'Engineered scalable Python ETL pipelines extracting enterprise data from Oracle SQL, MS SQL, and SAP HANA into an AWS Data Lake (S3, AWS Glue, EMR) to support predictive modeling.',
      'Applied statistical modeling and data mining to optimize insurance operations and lead conversion, delivering real-time Power BI executive dashboards tracking NPS, sales, HR, and product KPIs.',
    ],
  },
  {
    role: 'Earlier Career — Data Analyst, Data Science Intern & Full-Stack Python Developer',
    company: 'Phandeeyar Innovation Lab · Socialtek.io · Berakah Peneil Co., Ltd.',
    location: 'Myanmar & India',
    period: 'Sep 2018 – Nov 2020',
    highlights: [
      'Automated social media data extraction in Python and real-time hate-speech monitoring dashboards (Phandeeyar).',
      'Built an OpenCV + Dlib (HoG) computer vision attendance system achieving 98% face recognition accuracy (Socialtek.io).',
      'Developed custom Python/Odoo modules integrated with relational databases on Linux and mentored junior interns (Berakah Peneil).',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Computer Science (M.Sc.)',
    school: 'University of Mysore, Karnataka, India',
    score: 'GPA: 9.0 / 10.0',
  },
  {
    degree: 'Bachelor of Computer Science (B.C.Sc.)',
    school: 'University of Computer Studies, Yangon (UCSY), Myanmar',
    score: 'GPA: A',
  },
];
