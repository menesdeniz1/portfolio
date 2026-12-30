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
    'I build software end to end: vision and automation systems that run on factory lines, the desktop interfaces their operators use, and web apps, backends and dashboards. Mostly in C++, Python and TypeScript.',
  description:
    'Software engineer building computer vision, industrial automation, desktop and full-stack web software in C++, Python and TypeScript.'
};

export const links = {
  github: 'https://github.com/menesdeniz1',
  linkedin: 'https://www.linkedin.com/in/menesdeniz1',
  itch: 'https://menesdeniz.itch.io/devir'
};

export type Job = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  systems?: { name: string; runs: string; text: string; tech: string }[];
  note?: string;
};

export const jobs: Job[] = [
  {
    company: 'Kastamonu Entegre (Hayat Holding)',
    role: 'Software Engineer',
    period: 'Jul 2025 – Present',
    location: 'Istanbul',
    summary:
      'Built three production vision systems as the sole developer through their first release: all of the software and algorithms, from camera acquisition and model training to databases and operator interfaces. An outside supplier did the mechanical and optical design.',
    systems: [
      {
        name: 'Fiber analysis',
        runs: 'In three factories · patented',
        text: 'Measures MDF fibers from camera images and cut capital expenditure by 88% versus the commercial alternative. I am a named inventor on the patent, which the employer holds. A Python measurement engine runs as supervised background services with lens and light control and feeds a separate PySide6 operator interface.',
        tech: 'Python, PySide6, YOLO, ONNX Runtime, Basler, Siemens S7, OPC UA, PostgreSQL'
      },
      {
        name: 'Parquet defect inspection',
        runs: 'On three lines in two factories',
        text: 'Finds surface defects on moving boards and signals them to the PLC. It matched inspectors’ pass/fail decisions on 99.83% of test products. I collected and labelled the data, trained the models, and built the five-stage multithreaded pipeline, the image review screens and the Excel reports. In production since June 2026; rollout to 18 lines is planned.',
        tech: 'C++17, Qt 6, YOLO, OpenVINO, DirectML, OPC UA, SQLite'
      },
      {
        name: 'Panel geometry inspection',
        runs: 'On one line',
        text: 'Measures the diagonals and squareness of panels up to 8 m long with a line-scan camera. The decision logic is a hardware-free, unit-tested C++ library, and a watchdog restarts the application if it hangs.',
        tech: 'C++17, Qt 6, OpenCV, Basler, Siemens S7, Redis'
      },
      {
        name: 'Truck load measurement',
        runs: 'At five sites',
        text: 'Contributed to a system that fuses four LiDAR streams with motion compensation to estimate cargo volume, with web dashboards.',
        tech: 'SICK LiDAR, Flask, PostgreSQL'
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
  tech: string;
  // Shown as "Built by directing AI coding agents."
  agents?: boolean;
  links: { label: string; href: string }[];
};

export type ShownProject = Project & {
  image: { src: string; alt: string; width: number; height: number; caption?: string };
};

export const featured: ShownProject = {
  name: 'Devir',
  kind: 'Published browser game',
  text: 'A single-player strategy game with five ages, 15 units, 10 towers and three AI difficulty levels, in English and Turkish. The simulation core is deterministic, saves are checksummed, and an architecture test enforces the layer rules.',
  tech: 'TypeScript, PixiJS 8, Vite, Vitest, Playwright',
  agents: true,
  links: [
    { label: 'Play on itch.io', href: 'https://menesdeniz.itch.io/devir' },
    { label: 'Devir source', href: 'https://github.com/menesdeniz1/devir' }
  ],
  image: {
    src: '/projects/devir-industrial.webp',
    alt: 'Devir in play during the Industrial Age: soldiers and steam cannons fight over a gold mine between two factory bases.',
    width: 1280,
    height: 720
  }
};

export const shown: ShownProject[] = [
  {
    name: 'KeepMoney',
    kind: 'Self-hosted price tracker',
    text: 'Shows how today’s price compares with its history and alerts you at your target. A REST API, a Telegram bot, a CLI and a React dashboard share one service layer; fetching is guarded against SSRF on every redirect.',
    tech: 'FastAPI, PostgreSQL, React, Docker Compose',
    agents: true,
    links: [{ label: 'KeepMoney source', href: 'https://github.com/menesdeniz1/keepmoney' }],
    image: {
      src: '/projects/keepmoney-price.webp',
      alt: 'KeepMoney product page in Turkish: the current price, a note that it is the lowest in two months, and a 90-day price chart.',
      width: 1600,
      height: 1000,
      caption: 'Turkish interface, sample data'
    }
  },
  {
    name: 'TravelPlan',
    kind: 'Route and fare search engine',
    text: 'Finds trips across Europe and Turkey that combine flights with trains and buses, then ranks them by total cost, travel time and connection risk within a fixed flight-search budget.',
    tech: 'Python, Playwright, SQLite, GitHub Actions',
    agents: true,
    links: [{ label: 'TravelPlan source', href: 'https://github.com/menesdeniz1/travelplan' }],
    image: {
      src: '/projects/travelplan-routes.webp',
      alt: 'TravelPlan results in Turkish for Athens to Prague: a cheaper route through Bratislava by plane and bus beside the best direct option.',
      width: 1440,
      height: 900,
      caption: 'Turkish interface, a recorded Athens to Prague search'
    }
  },
  {
    name: 'docwalk',
    kind: 'Open-source contribution',
    text: 'Contributed the map view, presenter pacing, annotation features and follower mirroring to this Markdown-to-slides web app.',
    tech: 'TypeScript, React',
    agents: true,
    links: [
      { label: 'Open docwalk', href: 'https://emindeniz99.github.io/docwalk/' },
      { label: 'docwalk source', href: 'https://github.com/emindeniz99/docwalk' }
    ],
    image: {
      src: '/projects/docwalk.webp',
      alt: 'docwalk’s map view: the slides of a sample document laid out in one column, with a payment lifecycle diagram in focus.',
      width: 1600,
      height: 1000,
      caption: 'The map view, with docwalk’s sample document'
    }
  }
];

export const more: Project[] = [
  {
    name: 'Dad’s on Duty',
    kind: 'Online co-op game, in development',
    text: 'A physics comedy for one to four players. An engine-free C# core holds the rules, the enemy AI and a custom binary network protocol. Source is private.',
    tech: 'Unity 6, C#',
    agents: true,
    links: []
  },
  {
    name: 'KeepAwake',
    kind: 'Desktop utility',
    text: 'A tray app that keeps a computer awake during scheduled hours, with a work/break timer, an installer and an in-app updater.',
    tech: 'Python, PySide6, GitHub Actions',
    agents: true,
    links: [{ label: 'KeepAwake source', href: 'https://github.com/menesdeniz1/keepawake' }]
  },
  {
    name: 'Unity case studies',
    kind: 'Take-home projects for game studios',
    text: 'A Blast-style puzzle with JSON-defined levels, and a PAC-MAN-style game with a four-state ghost AI.',
    tech: 'Unity, C#',
    links: []
  }
];

export const skills = [
  { area: 'Computer vision & ML', items: 'OpenCV, PyTorch (Ultralytics YOLO), CUDA training, ONNX Runtime (OpenVINO, DirectML), INT8 quantization' },
  { area: 'Industrial automation', items: 'PLC communication (Siemens S7), OPC UA, Basler pylon, SICK LiDAR' },
  { area: 'Desktop & systems', items: 'Qt 6, PySide6, multithreading, IPC, Windows services, Excel reporting' },
  { area: 'Web & backend', items: 'FastAPI, Flask, REST APIs, React, Next.js, Tailwind CSS, PostgreSQL, SQLite, Redis, Kafka' },
  { area: 'Games', items: 'Unity, Godot, PixiJS' },
  { area: 'Testing & delivery', items: 'Git, Docker Compose, GitHub Actions, CMake, CTest, pytest, Vitest, Playwright' },
  { area: 'Languages', items: 'C++, Python, C#, TypeScript, JavaScript, SQL' }
];

export const education = [
  {
    title: 'B.Sc. in Computer Engineering',
    school: 'Bahçeşehir University, Istanbul',
    detail: '2020 – 2025. Full scholarship, taught in English.'
  },
  {
    title: 'Science & Math',
    school: 'Bornova Anatolian High School, Izmir',
    detail: '2016 – 2020'
  }
];

export const languages = 'Turkish (native), English (advanced)';
