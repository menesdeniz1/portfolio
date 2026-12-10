// Every claim on the site lives in this file. Keep it in step with the CV:
// no test counts, "built by directing AI coding agents" where it applies,
// no studio names, no phone number.

export const profile = {
  name: 'Mücahid Enes Deniz',
  shortName: 'Enes Deniz',
  role: 'Software Engineer',
  focus: 'Industrial computer vision · C++ & Python',
  location: 'Istanbul, Türkiye',
  email: 'mucahidenesdeniz@gmail.com',
  summary:
    'I build production computer vision and industrial automation software in C++ and Python, from camera acquisition and model training to PLC integration and operator interfaces. In my own time I build games.',
  description:
    'Software engineer building production computer vision and industrial automation systems in C++ and Python. Named inventor on a patented fiber analysis system running in three factories.'
};

export const links = {
  github: 'https://github.com/menesdeniz1',
  linkedin: 'https://www.linkedin.com/in/menesdeniz1',
  itch: 'https://menesdeniz.itch.io/devir',
  resume: '/resume.pdf'
};

export const highlights = [
  { value: '3', label: 'production vision systems built as the sole developer through first release' },
  { value: '3 factories', label: 'run the patented fiber analysis system' },
  { value: '99.83%', label: "match with inspectors' pass/fail decisions on parquet test products" },
  { value: '5 mm', label: 'measurement tolerance on 8 m panels' }
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  systems?: { name: string; text: string; tags: string[] }[];
  note?: string;
};

export const jobs: Job[] = [
  {
    company: 'Kastamonu Entegre (Hayat Holding)',
    role: 'Software Engineer',
    period: 'Jul 2025 – Present',
    location: 'Istanbul',
    summary:
      'Built three production vision systems (fiber analysis, parquet defect inspection, panel geometry inspection) as the sole developer through their first production release. I wrote all of the software and algorithms, from camera acquisition and model training to backend services, databases and operator interfaces; mechanical and optical design came from an outside supplier.',
    systems: [
      {
        name: 'Fiber analysis (patented)',
        text: 'Vision software that analyzes MDF fibers in three factories and cut capital expenditure by 88% versus the commercial alternative. I am a named inventor on the patent, which the employer holds. The current generation is Python: a headless engine and a PySide6 interface over WebSocket IPC, PostgreSQL and Redis with a local SQLite outbox for database outages, and Docker services with health-gated updates that roll back on failure. The earlier generation was C++/Qt.',
        tags: ['Python', 'PySide6', 'Basler', 'YOLO', 'ONNX Runtime', 'Siemens S7', 'OPC UA', 'Kafka']
      },
      {
        name: 'Parquet defect inspection',
        text: 'A C++17/Qt 6 application with a five-stage, multithreaded acquisition, stitching and inference pipeline with bounded queues. YOLO segmentation through ONNX Runtime with OpenVINO or DirectML and tiled inference runs in real time on Windows industrial PCs with integrated GPUs, without a discrete GPU. I collected and labelled the data, trained the models and built tooling for INT8 quantization and replay-based threshold tuning. In production since June 2026, now on three lines, matching inspectors’ pass/fail decisions on 99.83% of test products; rollout to 18 lines is planned.',
        tags: ['C++17', 'Qt 6', 'OpenVINO', 'DirectML', 'INT8', 'SQLite']
      },
      {
        name: 'Panel geometry inspection',
        text: 'Diagonal and squareness measurement to within 5 mm on 8 m panels with dual Basler cameras, OpenCV and PLC-derived calibration. C++17 with a UI-independent, unit-tested core library and an HTTP API. In production on one line, with watchdog-based restart and camera fault recovery.',
        tags: ['C++17', 'OpenCV', 'Basler', 'Redis', 'Kafka']
      },
      {
        name: 'Truck load measurement',
        text: 'Contributed to a system that fuses four SICK LiDAR streams with motion compensation to estimate truck cargo volume, with Flask and PostgreSQL dashboards. In use at five sites.',
        tags: ['SICK LiDAR', 'Flask', 'PostgreSQL']
      }
    ],
    note: 'Management projected EUR 11.57M combined financial impact from the planned rollout of these four projects. The source code belongs to the employer.'
  },
  {
    company: 'Kastamonu Entegre (Hayat Holding)',
    role: 'TalenTree Long-Term Intern',
    period: 'Jul 2024 – Jun 2025',
    location: 'Istanbul',
    summary:
      'Supported industrial AI software development and deployment, and served as Scrum Master on a sustainable supplier selection project.'
  },
  {
    company: 'Harpeon',
    role: 'Mobile Application Development Intern',
    period: 'Jul 2023 – Sep 2023',
    summary: 'Built an API-integrated weather app and an office reservation UI prototype with React Native and Expo.'
  }
];

export type Project = {
  name: string;
  kind: string;
  text: string;
  tags: string[];
  links: { label: string; href: string }[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const featured: Project = {
  name: 'Devir',
  kind: 'Published browser game',
  text: 'A single-player strategy game: five ages, 15 units, 10 towers and three AI difficulty levels, in English and Turkish. The deterministic simulation core uses command and strategy patterns, seeded randomness and checksummed saves; an architecture test enforces the layer rules, and unit and end-to-end tests cover it. Built by directing AI coding agents: I set the architecture, the test strategy and the acceptance criteria.',
  tags: ['TypeScript', 'PixiJS 8', 'Vite', 'Vitest', 'Playwright'],
  links: [
    { label: 'Play on itch.io', href: 'https://menesdeniz.itch.io/devir' },
    { label: 'Source', href: 'https://github.com/menesdeniz1/devir' }
  ],
  image: {
    src: '/projects/devir.webp',
    alt: 'Devir in play: two bases at either end of a single lane, stone-age units fighting in the middle, gold and unit buttons along the bottom.',
    width: 1600,
    height: 900
  }
};

export const projects: Project[] = [
  {
    name: 'Travelplan',
    kind: 'Route and fare search engine',
    text: 'Finds trips across Europe and Turkey that combine flights with train and bus legs: a best-first chain search over a fixed flight-search budget, calendar-price pruning, time-zone-aware connection rules, and cost and risk scoring. A multithreaded HTTP server, a Playwright browser pool, SQLite caches and a Telegram bot; tests run in GitHub Actions on Linux and Windows. Built by directing AI coding agents.',
    tags: ['Python', 'Playwright', 'SQLite'],
    links: [{ label: 'Source', href: 'https://github.com/menesdeniz1/travelplan' }]
  },
  {
    name: 'KeepMoney',
    kind: 'Self-hosted price tracker',
    text: 'One service layer behind a REST API, a Telegram bot and a CLI, with a polling worker and a React dashboard. Fetching is guarded against SSRF on every redirect hop, layer boundaries are enforced by tests, and Alembic migrations are checked on PostgreSQL in a multi-job GitHub Actions pipeline. Ships with Docker Compose. Built by directing AI coding agents.',
    tags: ['FastAPI', 'PostgreSQL', 'React', 'Docker'],
    links: [{ label: 'Source', href: 'https://github.com/menesdeniz1/keepmoney' }]
  },
  {
    name: "Dad's on Duty",
    kind: 'Online co-op game · in development',
    text: 'A four-player physics game, a hobby project. Host-authoritative networking with binary snapshots, clock sync, interpolation and server-side validation of player actions; navigation and perception AI; proximity voice chat; unit tests and a multi-process scenario suite. Built by directing AI coding agents. Source is private.',
    tags: ['Godot 4', 'GDScript', 'ENet'],
    links: []
  },
  {
    name: 'docwalk',
    kind: 'Open-source contribution',
    text: 'Added map mode, presenter pacing and annotation features to docwalk, a Markdown-to-slides web app, and extended its remote control. Built by directing AI coding agents.',
    tags: ['TypeScript', 'React'],
    links: [
      { label: 'Live app', href: 'https://emindeniz99.github.io/docwalk/' },
      { label: 'Source', href: 'https://github.com/emindeniz99/docwalk' }
    ]
  },
  {
    name: 'Unity case studies',
    kind: 'Take-home projects for game studios',
    text: 'A Blast-style puzzle with BFS matching, rocket power-ups, obstacle-aware gravity and JSON-defined levels, and a PAC-MAN-style game with buffered grid movement and a four-state ghost AI built on the state pattern, BFS pathfinding and line-of-sight chase.',
    tags: ['Unity', 'C#'],
    links: []
  }
];

export const skills = [
  { area: 'Languages', items: 'C++, Python, C#, TypeScript, JavaScript, SQL' },
  { area: 'Computer vision & ML', items: 'OpenCV, PyTorch (Ultralytics YOLO), CUDA training, ONNX Runtime (OpenVINO, DirectML), INT8 quantization' },
  { area: 'Systems & backend', items: 'Qt, PySide6, FastAPI, Flask, PostgreSQL, Redis, SQLite, Kafka, multithreading, IPC' },
  { area: 'Industrial integration', items: 'Basler Pylon, SICK LiDAR, Siemens S7, OPC UA' },
  { area: 'Testing & delivery', items: 'Git, Docker Compose, GitHub Actions, CMake, CTest, pytest, Vitest, Playwright' },
  { area: 'Game development', items: 'Unity, Godot, PixiJS' },
  { area: 'AI-assisted development', items: 'Claude Code and Codex agent workflows' }
];

export const education = {
  degree: 'B.Sc. in Computer Engineering',
  school: 'Bahçeşehir University, Istanbul',
  period: '2020 – 2025',
  detail: 'Full scholarship, taught in English'
};

export const languages = 'Turkish (native), English (advanced)';
