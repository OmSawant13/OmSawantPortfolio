// Everything the site says lives here. Edit this file to update the portfolio.

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBasePath = (path: string) => `${basePath}${path}`;

export const site = {
  name: "Om Sawant",
  role: "Full-stack & AI developer",
  // Change this to the real domain once the site is deployed.
  url: "https://omsawant13.github.io/OmSawantPortfolio",
  description:
    "Om Sawant is a Computer Science undergrad and full-stack developer building with React Native, Node.js, LLMs, RAG and computer vision.",
  location: "Navi Mumbai, India",
  timezone: "Asia/Kolkata",
  status: "Interning at Viliyo from Jan 2027",
  email: "omoffice1305@gmail.com",
  github: "https://github.com/OmSawant13",
  linkedin: "https://www.linkedin.com/in/om-sawant-48155a32a/",
  resume: withBasePath("/Om_Sawant_Resume.pdf"),
  latest: { label: "Now building", name: "Vibe", href: "#vibe", text: "Dating app for iOS, Android & web" },
};

export const highlights = [
  { value: "1,134", label: "hidden tests in my coding judge" },
  { value: "497", label: "real student records my OCR pipeline was validated on" },
  { value: "4+", label: "national hackathons led" },
  { value: "8.50", label: "CGPA at ITM Skills University" },
];

export type Job = {
  role: string;
  company: string;
  note?: string;
  logo?: string;
  upcoming?: boolean;
  period: string;
  summary: string;
  tags: string[];
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Intern",
    company: "Viliyo",
    period: "Jan – Jun 2027",
    upcoming: true,
    summary: "Starting a six-month internship on 4 January 2027.",
    tags: [],
    points: [],
  },
  {
    role: "Full-stack developer",
    company: "Bundlwise",
    note: "by IIM Kozhikode",
    logo: withBasePath("/logos/bundlwise_logo.webp"),
    period: "Apr – Oct 2026",
    summary: "Shipped features across the mobile app and backend of a subscription-management platform.",
    tags: ["React Native", "Node.js", "Express", "JWT"],
    points: [
      "Shipped features end to end across the React Native app and Node.js / Express backend of a subscription-management platform, in Agile sprints.",
      "Built reusable React Native components and core screens, standardising UI patterns so new screens came together faster.",
      "Implemented REST APIs and JWT auth behind subscription tracking, renewal reminders and user management.",
    ],
  },
  {
    role: "Software developer",
    company: "Desi Destiny",
    note: "consumer dating app startup",
    logo: withBasePath("/logos/desi_destiny_logo.webp"),
    period: "Sep 2025 – Jan 2026",
    summary: "Led the frontend and backend team building a dating app for Indian users.",
    tags: ["Team lead", "Architecture", "Real-time chat", "Auth"],
    points: [
      "Led the frontend and backend team: architecture decisions, sprint planning, task allocation and delivery timelines.",
      "Built secure authentication, real-time chat and engagement features.",
      "Coordinated developers, designers and business strategists across UI/UX, APIs, backend and deployment.",
    ],
  },
];

export const leadership = [
  {
    title: "Mentor, Idea Frame Hackathon",
    where: "ITM Skills University",
    period: "Aug 2026",
    text: "Selected to mentor teams on ideation, technical feasibility and prototyping, from problem statement to working demo.",
  },
  {
    title: "Hackathon team lead",
    where: "Mumbai Hacks and 4+ national hackathons",
    period: "2024 – now",
    text: "Led multidisciplinary teams shipping AI, EdTech, HealthTech and Travel-Tech prototypes under tight deadlines.",
  },
];

export type Visual = "sandbox" | "doc" | "chat" | "arm" | "health" | "phone";

export type Project = {
  id: string;
  name: string;
  kind: string;
  year: string;
  problem: string;
  solution: string;
  points: string[];
  stack: string[];
  repo?: string;
  live?: string;
  visual: Visual;
  tagline: string;
  metrics: { value: string; label: string }[];
  wide?: boolean;
  status?: string;
  demo?: { src: string; poster: string; caption: string };
};

export const projects: Project[] = [
  {
    id: "vibe",
    name: "Vibe",
    tagline: "A dating app about real people, not endless swiping.",
    metrics: [{ value: "10", label: "onboarding steps" }, { value: "3", label: "adaptive themes" }, { value: "60fps", label: "gestures" }],
    kind: "Dating app · iOS, Android & web",
    year: "2026",
    status: "Currently working on",
    problem: "Most dating apps feel like endless swiping, not meeting real people.",
    solution:
      "A complete dating-app front end with a swipe deck, matches and chat, and a look that adapts to each user. The backend comes next.",
    points: [
      "The full flow: sign-up, a 10-step onboarding with phone OTP, swipe deck, matches, chat, filters and settings.",
      "Themes that adapt to each user: the whole app re-colours to Rose, Ocean or Violet from the gender picked in onboarding, and users can switch it.",
      "Swipes, sheets and transitions run on the UI thread with Reanimated and Gesture Handler, for smooth 60fps on device.",
      "Own design system and SVG brand icon. It runs on mock data today, with the API layer already in place for the backend.",
    ],
    stack: ["React Native", "Expo", "TypeScript"],
    visual: "phone",
    wide: true,
  },
  {
    id: "codeforge",
    name: "CodeForge",
    tagline: "A LeetCode-style judge that runs your code safely in Docker.",
    metrics: [{ value: "175", label: "problems" }, { value: "1,134", label: "hidden tests" }, { value: "4", label: "languages" }],
    kind: "Coding judge & placement prep",
    year: "2025",
    problem:
      "Placement prep is scattered across sites, and a judge that runs other people's code has to do it safely.",
    solution:
      "One platform with 175 DSA problems, live verdicts, timed contests and a 58-day plan. Every submission runs locked inside Docker.",
    points: [
      "1,134 hidden tests, with verdicts streamed live over Socket.io.",
      "Sandbox per submission: no network, read-only filesystem, 512 MB cap, PID limit, non-root user.",
      "Supports Python, Java, C++17 and Node.js.",
      "JWT auth with refresh-token rotation.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Docker", "Socket.io"],
    repo: "https://github.com/OmSawant13/CODEFROGE",
    live: "https://codefroge-frontend.vercel.app/",
    visual: "sandbox",
  },
  {
    id: "result-dispatcher",
    name: "Private Result Dispatcher",
    tagline: "Each student gets only their own result, privately.",
    metrics: [{ value: "497", label: "real records" }, { value: "26", label: "pytest tests" }, { value: "0", label: "PII sent to AI" }],
    kind: "Privacy-first OCR pipeline",
    year: "2026",
    problem:
      "Results get shared as one sheet for the whole batch, so every student can see everyone else's marks.",
    solution:
      "It reads the marksheet PDF and emails each student only their own result, without sending personal data to an AI.",
    points: [
      "OCR that works on any layout: OpenCV grid fitting plus glyph-shape clustering.",
      "Only low-confidence crops go to Gemini for checking, so no PII reaches the LLM.",
      "Validated on 497 real student records, with 26 pytest tests.",
      "NEEDS_REVIEW queue, live progress over SSE, and Gmail dispatch.",
    ],
    stack: ["FastAPI", "OpenCV", "Tesseract", "Gemini", "MongoDB"],
    repo: "https://github.com/OmSawant13/Private-Result-Dispatcher",
    visual: "doc",
  },
  {
    id: "khabri",
    name: "Khabri",
    tagline: "Verified news on Telegram, three times a day.",
    metrics: [{ value: "3×", label: "briefings a day" }, { value: "2+", label: "sources to verify" }, { value: "0", label: "repeats" }],
    kind: "AI news agent on Telegram",
    year: "2026",
    problem: "Fake and repeated news spreads fast, and most feeds don't check anything.",
    solution:
      "An AI agent that checks every story against trusted outlets and sends a short, verified briefing on Telegram three times a day.",
    points: [
      "A story is marked verified only when 2+ trusted outlets report it, checked through Brave Search.",
      "Never sends the same story twice.",
      "Tap any story to discuss or fact-check it with the AI.",
      "Sections like Stocks and Sports, plus live market data.",
    ],
    stack: ["Python", "LangGraph", "Groq", "Brave API", "SQLite", "MCP"],
    repo: "https://github.com/OmSawant13/Khabri",
    visual: "chat",
  },
  {
    id: "robogui-arm",
    name: "RoboGui-Arm",
    tagline: "Control a 6-axis robot arm with your bare hand.",
    metrics: [{ value: "6", label: "axes" }, { value: "21", label: "hand points" }, { value: "Real", label: "servo output" }],
    kind: "Robotic arm control",
    year: "2026",
    problem: "Moving a robotic arm joint by joint is slow and unintuitive.",
    solution:
      "Raise your hand to the webcam and a 6-axis arm follows it, in a 3D simulator first and then on real servos.",
    points: [
      "Analytical forward and inverse kinematics with joint limits.",
      "MediaPipe Hands maps wrist position, palm depth and a closed fist to smoothed 3D targets.",
      "Reachability point clouds and waypoint playback.",
      "Serial output for Arduino / PCA9685 servo controllers.",
    ],
    stack: ["Three.js", "MediaPipe", "JavaScript"],
    repo: "https://github.com/OmSawant13/Roboarm",
    visual: "arm",
    demo: {
      src: withBasePath("/videos/roboarm-demo.mp4"),
      poster: withBasePath("/videos/roboarm-poster.jpg"),
      caption: "Driving the 3D arm with hand gestures through the webcam.",
    },
  },
  {
    id: "health-link",
    name: "Health-Link",
    tagline: "Patients, doctors and hospitals on one platform.",
    metrics: [{ value: "3", label: "portals" }, { value: "AI", label: "X-ray & lab reading" }, { value: "Every", label: "record access logged" }],
    kind: "Healthcare platform · 3 portals",
    year: "2025",
    problem:
      "A patient's medical history is spread across different doctors and hospitals, with no easy or safe way to share it.",
    solution:
      "One platform with separate portals for patients, doctors and hospitals, sharing a single Health Locker, plus AI that reads X-rays and lab reports.",
    points: [
      "Patients search and book doctors, get a QR code for each appointment, and can cancel or reschedule.",
      "Health Locker: the full medical history, shared securely, with a log of everyone who accessed it.",
      "Doctors get a daily dashboard, long-term patient tracking with daily check-ins, and a QR scanner to pull up a patient.",
      "Hospitals look patients up by ID or QR, upload reports and check allergies.",
      "Gemini Vision analyses X-rays and lab reports, writes health summaries and spots hereditary patterns in family history.",
      "JWT with role-based access, bcrypt, Helmet, CORS, rate limiting and access logging.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini Vision", "JWT"],
    repo: "https://github.com/OmSawant13/Medical",
    visual: "health",
    wide: true,
    demo: {
      src: withBasePath("/videos/healthlink-demo.mp4"),
      poster: withBasePath("/videos/healthlink-poster.jpg"),
      caption: "The patient journey: finding a doctor, booking, and managing records.",
    },
  },
];

export type Archive = {
  id: string;
  name: string;
  year: string;
  category: "AI" | "Mobile" | "Web" | "Hackathon";
  description: string;
  stack: string[];
  url?: string; // no url = private repo
  live?: string;
  image?: string;
};

export const archive: Archive[] = [
  {
    id: "astra",
    name: "Astra",
    year: "2026",
    category: "AI",
    description: "A voice assistant you talk to in real time, with tools it can call to get things done for you.",
    stack: ["Python", "MCP", "LiveKit", "Gemini"],
  },
  {
    id: "emailbot",
    name: "EmailBot",
    year: "2026",
    category: "AI",
    description: "Two AI agents, a Drafter and an Auditor, that write and review emails together. Understands Hinglish.",
    stack: ["Node.js", "React", "Gemini", "Llama (Ollama)"],
    url: "https://github.com/OmSawant13/EmailBot",
    live: "https://emailbot-sigma.vercel.app/",
    image: withBasePath("/previews/emailbot.webp"),
  },
  {
    id: "apnadukan",
    name: "ApnaDukan",
    year: "2026",
    category: "Web",
    description: "Helps neighbourhood kirana stores manage products, orders and customer credit.",
    stack: ["JavaScript"],
    url: "https://github.com/OmSawant13/ApnaDukan",
  },
  {
    id: "bookstop",
    name: "BookStop",
    year: "2026",
    category: "Web",
    description: "A Gen Z book marketplace to discover, buy and swap books.",
    stack: ["JavaScript", "Python"],
    url: "https://github.com/OmSawant13/BookStop",
  },
  {
    id: "8eenstore",
    name: "8eenStore",
    year: "2025",
    category: "Web",
    description: "A clothing store website with separate dashboards for customers and the admin.",
    stack: ["React"],
    url: "https://github.com/OmSawant13/8eenStore",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "JavaScript", "SQL", "HTML", "CSS"] },
  { group: "Frontend", items: ["React", "React Native", "Three.js"] },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI", "REST", "Socket.io", "SSE", "JWT"] },
  { group: "Databases", items: ["MongoDB", "MySQL", "SQLite"] },
  { group: "AI & vision", items: ["Gemini", "Llama (Ollama)", "LangGraph", "Groq", "RAG", "LiveKit", "OpenCV", "Tesseract", "MediaPipe"] },
  { group: "Tools", items: ["Docker", "Git", "Firebase", "pytest"] },
];

export const education = {
  school: "ITM Skills University",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2024 – 2028",
  grade: "CGPA 8.50",
  coursework: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "OOP"],
};
