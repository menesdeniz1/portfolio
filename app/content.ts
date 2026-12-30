// Every claim on the site lives in this file. Keep it in step with the CV:
// no test counts, "built by directing AI coding agents" where it applies,
// no studio names, no phone number.

export const profile = {
  name: 'Mücahid Enes Deniz',
  shortName: 'Enes Deniz',
  role: 'Software Engineer',
  focus: 'Computer vision · Industrial automation · Full-stack',
  location: 'Istanbul, Türkiye',
  email: 'mucahidenesdeniz@gmail.com',
  summary:
    'I build software end to end: computer vision and automation systems that run on factory lines, desktop interfaces for the people who operate them, and the backends, dashboards and web apps around them. Mostly in C++, Python and TypeScript.',
  description:
    'Software engineer building computer vision, industrial automation, desktop and full-stack web software in C++, Python and TypeScript.'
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
  { value: '88%', label: 'lower capital expenditure than the commercial fiber analysis alternative' }
];

export const capabilities = [
  {
    title: 'Computer vision & ML',
    text: 'Camera acquisition, data labelling, model training and real-time inference with OpenCV, YOLO and ONNX Runtime.'
  },
  {
    title: 'Industrial integration',
    text: 'PLC and OPC UA communication, industrial cameras and LiDAR, and services that restart themselves on the factory floor.'
  },
  {
    title: 'Desktop applications',
    text: 'Operator interfaces in Qt 6 and PySide6, with inspection history, image review and Excel reports.'
  },
  {
    title: 'Web & backend',
    text: 'REST APIs, databases, background workers, dashboards and React frontends, tested in CI.'
  }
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
        text: 'Vision software that measures MDF fibers in three factories and cut capital expenditure by 88% versus the commercial alternative. I am a named inventor on the patent, which the employer holds. The current generation is Python: a measurement engine and a separate PySide6 interface, automated lens and light control, line status over OPC UA, PostgreSQL storage, and supervised Windows services with health checks. The earlier generation was C++/Qt.',
        tags: ['Python', 'PySide6', 'Basler', 'YOLO', 'ONNX Runtime', 'Siemens S7', 'OPC UA', 'PostgreSQL']
      },
      {
        name: 'Parquet defect inspection',
        text: 'A C++17/Qt 6 application with a five-stage, multithreaded pipeline: acquisition, stitching, inference, decision and storage. A YOLO model runs through ONNX Runtime, with DirectML on NVIDIA cards or OpenVINO on Intel integrated graphics, and defective boards are signalled to the PLC over OPC UA or S7. Operators get inspection history, side-by-side image review and Excel reports. I collected and labelled the data and trained the models. In production since June 2026, now on three lines in two factories, matching inspectors’ pass/fail decisions on 99.83% of test products; rollout to 18 lines is planned.',
        tags: ['C++17', 'Qt 6', 'YOLO', 'OpenVINO', 'DirectML', 'OPC UA', 'SQLite']
      },
      {
        name: 'Panel geometry inspection',
        text: 'Measures the diagonals and squareness of panels up to 8 m long with a Basler line-scan camera and OpenCV. C++17 and Qt 6 with a hardware-free, unit-tested core library, Siemens S7 communication, and results sent to SQLite and Redis. In production on one line, with a watchdog that restarts the application if it hangs.',
        tags: ['C++17', 'Qt 6', 'OpenCV', 'Basler', 'Siemens S7', 'Redis']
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
    name: 'TravelPlan',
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
    text: 'A first-person physics comedy for one to four players, a hobby project. An engine-free C# core holds the rules, the enemy AI and a custom binary network protocol, so it builds and runs its tests without Unity. The host simulates the world and sends compressed snapshots; proximity voice chat is built in. Built by directing AI coding agents. Source is private.',
    tags: ['Unity 6', 'C#', 'Netcode for GameObjects'],
    links: []
  },
  {
    name: 'docwalk',
    kind: 'Open-source contribution',
    text: 'Contributed map mode, presenter pacing, annotation features and follower mirroring to docwalk, a Markdown-to-slides web app. Built by directing AI coding agents.',
    tags: ['TypeScript', 'React'],
    links: [
      { label: 'Live app', href: 'https://emindeniz99.github.io/docwalk/' },
      { label: 'Source', href: 'https://github.com/emindeniz99/docwalk' }
    ]
  },
  {
    name: 'KeepAwake',
    kind: 'Desktop utility',
    text: 'A system-tray app that keeps a computer awake during scheduled hours, with a work/break timer. Separate Windows and Linux/X11 backends behind a Qt-free core; GitHub Actions builds the Windows installer, and the in-app updater checks each download against its SHA-256. Built by directing AI coding agents.',
    tags: ['Python', 'PySide6', 'PyInstaller'],
    links: [{ label: 'Source', href: 'https://github.com/menesdeniz1/keepawake' }]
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
  { area: 'Web & backend', items: 'FastAPI, Flask, REST APIs, React, Next.js, Tailwind CSS, PostgreSQL, SQLite, Redis, Kafka' },
  { area: 'Desktop & systems', items: 'Qt 6, PySide6, multithreading, IPC, Windows services, Excel reporting' },
  { area: 'Industrial integration', items: 'PLC communication (Siemens S7), OPC UA, Basler pylon, SICK LiDAR' },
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
