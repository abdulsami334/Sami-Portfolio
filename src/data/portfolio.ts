import {
  Activity,
  Bot,
  BrainCircuit,
  Cloud,
  Database,
  Github,
  GraduationCap,
  Images,
  Linkedin,
  ListChecks,
  Mail,
  Mic,
  PhoneCall,
  ServerCog,
  Trophy,
  Workflow,
  Wrench
} from "lucide-react";
import { SiDocker, SiDotnet, SiFastapi, SiGit, SiMongodb, SiMysql, SiOnnx, SiOpencv, SiPostgresql, SiPytest, SiPython, SiPytorch, SiSharp } from "react-icons/si";
import type { ArchitectureItem, Capability, Experience, Project, SkillGroup } from "@/lib/types";

export const profile = {
  name: "Abdul Sami Ghuri",
  displayName: "Abdul Sami",
  role: "AI & Automation Engineer",
  location: "Karachi, Pakistan",
  email: "abdulsamig334@gmail.com",
  phone: "+92 321 2893105",
  whatsapp: "https://wa.me/923212893105?text=Hi%20Sami%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20",
  github: "https://github.com/abdulsami334",
  linkedin: "https://www.linkedin.com/in/sami-ghouri-2819ba25a/",
  website: "https://sami-portfolio-ebon.vercel.app",
  resume: "/Resume-Abdul-Sami-Ghuri-AI-and-Backend.pdf",
  headline: "AI engineer and software developer building workflow automation, voice agents, backend systems and integrations with Python and C#.",
  intro:
    "Junior AI Developer at ChildLife Foundation, working in Python (FastAPI) and C# (ASP.NET Core, SQL Server). I start from the real-world problem, weigh the trade-offs, and test against real calls, real field images and real users before calling something done.",
  heroSupporting: [
    "I build software that can take over repetitive tasks, from document processing and data entry to follow-ups and connecting disconnected systems.",
    "Currently at ChildLife Foundation, I work on AI-driven solutions that bring intelligent automation into real-world healthcare workflows, combining software engineering with practical AI applications."
  ],
  heroPhrases: ["AI agents and voice automation", "Backend APIs in Python and C#", "System and API integrations", "Computer vision for the field"],
  openTo: ["AI Engineer", "Backend Engineer (Python / .NET)", "Forward Deployed Engineer", "Applied AI / Computer Vision"],
  social: [
    { label: "GitHub", href: "https://github.com/abdulsami334", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sami-ghouri-2819ba25a/", icon: Linkedin },
    { label: "Email", href: "mailto:abdulsamig334@gmail.com", icon: Mail }
  ]
};

export const recruiterSignals = [
  { label: "Clinical protocols in the AI voice agent", value: "16", icon: Mic },
  { label: "Simultaneous live calls verified on Azure", value: "3", icon: PhoneCall },
  { label: "Automated tests passing on CropGuard's scanning service", value: "127", icon: ListChecks },
  { label: "Labelled images used to train CropGuard's detector", value: "11,574", icon: Images }
];

export const about =
  "Driven by curiosity and a passion for engineering, I enjoy designing software architectures, solving complex technical challenges, and exploring how technology can be made better. From system design to AI-powered applications, I’m always looking for smarter ways to turn ideas into reliable, well-engineered solutions.";

export const skills: SkillGroup[] = [
  {
    title: "Backend",
    summary: "APIs, services and data access in Python and C#.",
    icon: ServerCog,
    skills: ["Python", "C#", "ASP.NET Core", "Entity Framework Core", "FastAPI", "REST APIs", "WebSockets", "JWT", "Clean Architecture"]
  },
  {
    title: "Voice and LLM",
    summary: "Real-time speech pipelines and LLMs wired into existing systems.",
    icon: Bot,
    skills: ["LLM Integration", "Azure OpenAI", "Azure Speech (STT, TTS)", "Prompt Engineering", "Structured Outputs"]
  },
  {
    title: "Computer Vision and ML",
    summary: "Detection, classification and honest evaluation on field data.",
    icon: BrainCircuit,
    skills: ["YOLO11", "CNNs", "OpenCV", "XGBoost", "ONNX Runtime", "Model Evaluation"]
  },
  {
    title: "Data",
    summary: "Relational schemas shaped around the queries the product runs.",
    icon: Database,
    skills: ["SQL Server", "Azure SQL", "T-SQL Stored Procedures", "PostgreSQL", "MySQL", "MongoDB", "Schema Design"]
  },
  {
    title: "Cloud and Delivery",
    summary: "Getting services deployed, observed and into users' hands.",
    icon: Cloud,
    skills: ["Azure App Service", "Docker", "CI/CD", "Git", "GitHub", "UAT Rollout", "Latency Profiling"]
  },
  {
    title: "Mobile, Testing and Tools",
    summary: "Flutter clients for my APIs, tests that pin behaviour, and AI tools used with review.",
    icon: Wrench,
    skills: ["Flutter", "Dart", "pytest", "xUnit", "Playwright", "SonarQube", "Claude Code", "Codex CLI"]
  }
];

export const experiences: Experience[] = [
  {
    role: "Junior AI Developer",
    company: "ChildLife Foundation",
    period: "Aug 2026 - Present",
    logo: "CLF",
    summary: "Building an AI voice agent for a healthcare intake workflow (Python backend, currently in user acceptance testing), plus C# fixes in the organisation's ASP.NET EMR.",
    achievements: [
      "Worked with doctors to automate a repetitive intake step: an AI voice agent calls parents in Urdu or Punjabi, follows 16 clinical question protocols and prepares an English summary for the clinical team.",
      "Built the Python (FastAPI) backend: REST endpoints to start and track calls, and a real-time WebSocket audio pipeline (speech to text, LLM, text to speech) that keeps several live calls responsive in one process.",
      "Integrated with the existing EMR through its REST API: background workers take the next patient from the queue, place the call, report the outcome and post the summary, with timeouts and retries.",
      "Deployed the voice service to Azure App Service for UAT and verified 3 simultaneous live calls on 3 mobile networks.",
      "Designed versioned, append-only clinical configuration in Azure SQL (T-SQL stored procedures, functions and views) so question sets can be changed or rolled back without a code release. Built and tested on SQL Server LocalDB; not yet enabled or tested in UAT.",
      "Wrote 34 automated test scripts that run with all external services stubbed; all 34 pass. Added a separate stored-procedure test suite on SQL Server LocalDB.",
      "In the C# ASP.NET EMR, updated the calculation logic used in the AI prompts, and developed parsing that turns multi-step suggestions into separate order rows."
    ],
    technologies: ["Python", "FastAPI", "WebSockets", "REST APIs", "Azure SQL", "T-SQL", "Azure OpenAI", "Azure Speech", "Azure App Service", "C#", "ASP.NET"]
  },
  {
    role: "Full Stack Developer Intern",
    company: "10Pearls Shine Program",
    period: "Dec 2025 - Mar 2026",
    logo: "10P",
    summary: "Shipped product features in an Agile Scrum team with code review, CI/CD and quality gates.",
    achievements: [
      "Designed modular REST APIs using Clean Architecture and OOP, with peer code review and CI/CD.",
      "Diagnosed production concurrency issues to root cause through systematic debugging.",
      "Integrated LLM and agentic AI features via the Groq API.",
      "Enforced code quality with unit tests and SonarQube static analysis."
    ],
    technologies: ["REST APIs", "Clean Architecture", "OOP", "LLMs", "Groq API", "SonarQube", "CI/CD", "Agile Scrum"]
  },
  {
    role: "Software Engineer Intern",
    company: "Matz Solutions Pvt Ltd",
    period: "Jul 2025 - Sep 2025",
    logo: "MS",
    summary: "Worked across the mobile-to-backend boundary on API integration and debugging.",
    achievements: [
      "Integrated REST APIs across authentication, real-time data and database layers (MySQL, MongoDB).",
      "Diagnosed mobile-to-backend defects through root cause analysis."
    ],
    technologies: ["REST APIs", "MySQL", "MongoDB", "Debugging"]
  }
];

export const projects: Project[] = [
  {
    title: "AI Calling Assistant",
    tier: "flagship",
    category: "Voice AI",
    status: "ChildLife Foundation · in UAT",
    description:
      "A real-time AI voice agent that calls parents in Urdu or Punjabi, runs 16 clinical intake protocols and prepares an English summary in the organisation's existing EMR.",
    problem:
      "Pediatric intake is repetitive question-and-answer work, and parents have to be reached by phone in Urdu or Punjabi, not through an English web form.",
    solution:
      "An agent that takes the next job from the EMR, calls the parent, follows the right clinical protocol and posts an English summary back, so physician assistants start from a completed history.",
    architecture:
      "The EMR's patient queue feeds Python worker threads. Each call streams over WebSockets to a FastAPI media server: speech to text, Azure OpenAI, then text to speech. The service runs on Azure App Service for UAT.",
    challenges: [
      "Keeping several live calls responsive inside one server process",
      "Making sure overlapping calls can never mix up summaries",
      "Live calls dropping during testing",
      "Keeping AI-generated summaries complete when speech recognition is unclear"
    ],
    decisions: [
      "Ran blocking SDK calls off the event loop; verified with 3 simultaneous calls on 3 networks",
      "Keyed every record by the call-leg ID",
      "Traced the drops to a dev tunnel (WebSocket close 1005) and moved to Azure App Service",
      "Tightened the summary prompt rules and added automated checks for summary completeness"
    ],
    stack: ["Python", "FastAPI", "WebSockets", "Azure OpenAI", "Azure Speech", "Azure SQL", "Azure App Service", ".NET EMR"],
    metrics: ["16 clinical protocols", "3 simultaneous calls verified", "34 test scripts passing (stubbed)", "Urdu and Punjabi"],
    links: {},
    note: "Work project · code is private"
  },
  {
    title: "CropGuard AI",
    tier: "flagship",
    category: "Computer Vision",
    status: "Final Year Project · Team Lead (AI and Backend)",
    description:
      "A field-scanning system for early crop disease detection across rice, cotton and wheat: a YOLO11n detector in a tested FastAPI service, an ASP.NET Core 10 backend and a React web panel.",
    problem:
      "Our CNN classifier scored about 95% on its held-out test set but only 54.6% on 670 independent rice field photos, and flagged healthy fields as diseased.",
    solution:
      "Moved to object detection with YOLO11n and wrapped it in a scanning service that drops bad frames and only confirms a disease once it is seen in 2 or more frames.",
    architecture:
      "Phone frames go to a FastAPI scan service: blur and duplicate-frame filter, YOLO11n on ONNX Runtime (CPU), crop filter, multi-frame confirmation and XGBoost severity. The ASP.NET Core 10 Web API (Clean Architecture) calls it over HTTP. It uses EF Core code-first on SQL Server (11 tables, 12 migrations), JWT role-based auth for officers and admins, and background workers for scan jobs and an SMS outbox with retries (SMS provider not yet connected). A React 19 + Vite web panel with Leaflet maps consumes the API.",
    challenges: [
      "The gap between lab accuracy and real field images",
      "Public wheat datasets that box only one diseased leaf per photo",
      "Phone video full of blurry and repeated frames",
      "Long phone videos and slow ML calls blocking the API"
    ],
    decisions: [
      "Reported the 54.6% field result next to the ~95% test score",
      "Kept YOLO v1 after three experiments that did not beat it",
      "Kept ML in a Python service pinned by 127 tests, called from .NET over HTTP, instead of rewriting it in C#",
      "Ran scans as queued background jobs and alerts as an SMS outbox with retries"
    ],
    stack: ["Python", "YOLO11", "ONNX Runtime", "OpenCV", "XGBoost", "FastAPI", "pytest", "C#", "ASP.NET Core 10", "EF Core", "SQL Server", "xUnit", "React", "Leaflet"],
    metrics: ["11,574 labelled images", "0.77 mAP50 on test split", "127 pytest tests passing", "126 xUnit tests passing"],
    links: {},
    note: "Repository is private for now"
  },
  {
    title: "ApplyFlow AI",
    tier: "flagship",
    category: "Backend Systems",
    status: "Solo full-stack platform",
    description:
      "A job application platform that modernises a legacy C++ console app into an ASP.NET Core API, a Next.js web app and a Python AI service for resume matching.",
    problem:
      "Job seekers need more than a spreadsheet: structured application data, workflow visibility, resume assets and analytics in one reliable system.",
    solution:
      "An ASP.NET Core backend with JWT auth, EF Core on PostgreSQL and REST APIs for applications, a Kanban board and analytics; a Python FastAPI service scores resume-to-job fit; and a migration script moves the legacy data.",
    architecture:
      "A layered ASP.NET Core monolith (Controllers, Services, EF Core data access) over PostgreSQL. The backend calls a Python FastAPI service that combines TF-IDF cosine similarity, a scikit-learn domain classifier and skills overlap into a weighted ATS score. A Next.js 15 / React 19 frontend consumes the API, and Docker Compose runs the stack.",
    challenges: [
      "Avoiding premature microservices complexity",
      "Moving data out of a legacy C++ console app",
      "Modeling applications, workflow stages, analytics and resumes",
      "Testing backend logic with confidence"
    ],
    decisions: [
      "Chose a layered monolith and kept only the AI service separate",
      "EF Core with a normalized PostgreSQL schema",
      "Stateless JWT auth with BCrypt-hashed passwords",
      "20 xUnit test cases on the services and Playwright UI tests on the frontend"
    ],
    stack: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "JWT", "Python", "FastAPI", "scikit-learn", "Next.js", "React", "xUnit", "Playwright", "Docker"],
    metrics: ["20 xUnit test cases", "Legacy C++ → .NET", "Weighted ATS scoring", "Docker Compose"],
    links: { github: "https://github.com/abdulsami334/ApplyFlow-AI" }
  },
  {
    title: "Mosque Locator",
    tier: "flagship",
    category: "Mobile",
    status: "Flutter app + REST API",
    ownership: "Personal Project · Solo",
    description:
      "A Flutter app that finds nearby mosques on a map, backed by a Node.js API with MongoDB geospatial search and a contributor and admin review workflow.",
    problem:
      "Mosque details such as prayer times and facilities are scattered and go out of date, and anyone adding a mosque needs a check so the map stays accurate.",
    solution:
      "Users find mosques near their GPS location, see prayer times and amenities, and get in-app directions. Signed-in contributors add mosques, and an admin must approve each contributor first.",
    architecture:
      "A Flutter client (Google Maps, Geolocator, Directions API, Provider) calls an Express 5 REST API. MongoDB stores mosques as GeoJSON points with a 2dsphere index; JWT middleware protects write routes and an admin middleware guards approval routes. Contributor profile photos upload through Multer to Cloudinary.",
    challenges: [
      "Nearby search over coordinates, not text",
      "Stopping the same mosque from being added twice",
      "Separating contributor and admin permissions"
    ],
    decisions: [
      "GeoJSON points with a 2dsphere index and $near queries",
      "Checks the nearest mosque within 1 km and rejects a duplicate name",
      "JWT with bcrypt-hashed passwords, plus admin approval of contributors"
    ],
    stack: ["Flutter", "Dart", "Google Maps", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary"],
    metrics: ["Geospatial $near search", "1 km duplicate check", "Contributor approval", "In-app directions"],
    links: {
      github: "https://github.com/abdulsami334/Mosque-Locator-Frontend",
      githubBackend: "https://github.com/abdulsami334/Mosque-Locator-Backend"
    }
  },
  {
    title: "UrbanEye",
    tier: "more",
    category: "Mobile",
    status: "Flutter app + 2 Node services",
    ownership: "Personal Project · Solo",
    description:
      "Citizens report electricity, gas, water and streetlight problems with a photo and a map pin, and track them; admins review and accept reports. A Flutter app on two Express + MongoDB services that share one JWT.",
    problem:
      "Utility complaints are made by phone or in person, with no exact location, no photo and no way for the citizen to follow up.",
    solution:
      "Citizens file a report with a photo and a pin on Google Maps and track its status in My Reports. Admins see every report with pending and accepted counts and accept them.",
    architecture:
      "Flutter client with Provider state calling two Express 5 services on MongoDB: a user service for signup, login and Cloudinary profile photos, and a report service for multipart report uploads (photos stored on the server) and admin-only status changes. Both verify the same JWT.",
    challenges: [
      "Turning a map tap into a usable street address",
      "Sending a photo, text and location in one authenticated request",
      "Keeping citizen and admin actions apart"
    ],
    decisions: [
      "Geolocator for current position, a tap-to-drop marker and reverse geocoding",
      "Multipart upload with a Bearer token for each report",
      "Split users and reports into separate services that share one JWT secret"
    ],
    stack: ["Flutter", "Dart", "Provider", "Google Maps", "Node.js", "Express", "MongoDB", "JWT"],
    metrics: ["Tap-to-pin map with reverse geocoding", "Photo and location in one authenticated upload", "Separate user and report services"],
    links: {
      github: "https://github.com/abdulsami334/UrbanEye-Frontend.",
      githubBackend: "https://github.com/abdulsami334/UrbanEye-Backend-Report-Service"
    }
  },
  {
    title: "FlashCraft",
    tier: "more",
    category: "Mobile",
    status: "Flutter + on-device OCR + Gemini",
    ownership: "Personal Project · Solo",
    description:
      "Reads text from photos of notes on the phone with ML Kit and asks Gemini for the key topics, ready to copy or share.",
    problem: "Students have pages of handwritten or printed notes and need the main topics out of them quickly.",
    solution:
      "Pick several note images or take a photo. The app reads the text on the phone with ML Kit, sends it to Gemini, and shows the key topics Gemini returns, ready to copy or share.",
    architecture:
      "Flutter client: image_picker and file_picker for camera and gallery, Google ML Kit text recognition on the device with a script picker, then a Gemini REST call. Provider holds the loading state and results.",
    challenges: ["Reading text from photos in different scripts", "Turning raw OCR text into useful topics", "Keeping the UI responsive during OCR and the AI call"],
    decisions: [
      "Ran OCR on the device so images never leave the phone",
      "Re-scan the images when the user changes the script",
      "Shimmer placeholders while Gemini responds"
    ],
    stack: ["Flutter", "Dart", "Google ML Kit", "Gemini API", "Provider"],
    metrics: ["On-device OCR in 5 scripts", "Images never leave the phone", "Re-scans when the script changes"],
    links: { github: "https://github.com/abdulsami334/FlashCraft-Frontend" }
  },
  {
    title: "CreditWise Loan Approval",
    tier: "more",
    category: "Applied AI",
    status: "Learning project",
    description: "A notebook comparing Logistic Regression, KNN and Naive Bayes for loan approval on 1,000 applicant records.",
    problem: "Loan decisions need structured analysis of applicant data and model behaviour before a recommendation can be trusted.",
    solution: "A notebook workflow: cleaning, encoding and correlation analysis, then three classifiers compared on an 80/20 split.",
    architecture: "Jupyter notebook: imputation, label and one-hot encoding, correlation analysis, StandardScaler, then Logistic Regression, KNN and Gaussian Naive Bayes with confusion matrices.",
    challenges: ["Handling missing applicant data", "Comparing models on more than accuracy"],
    decisions: ["Compared three classifiers and chose Naive Bayes for precision", "Used it to practise classical ML outside LLM systems"],
    stack: ["Python", "Jupyter", "pandas", "scikit-learn"],
    metrics: ["Imputation, encoding and correlation analysis", "Logistic Regression accuracy 0.865, F1 0.777", "Chose Naive Bayes for precision"],
    links: { github: "https://github.com/abdulsami334/CreditWise-Loan-Approval" }
  }
];

export const capabilitiesIntro = {
  eyebrow: "Services",
  title: "Software that turns real workflows into working systems.",
  description:
    "I'm a software engineer first. I design backends, connect systems and add AI where it removes real manual work. Below is what I can build, with related work from my job and my projects."
};

export const capabilities: Capability[] = [
  {
    title: "AI Automation",
    tagline: "Automate the repetitive steps people still do by hand.",
    icon: Bot,
    items: ["AI-powered workflow automation", "Voice agents and intelligent assistants", "Document data extraction and processing"],
    proofLabel: "Related experience",
    proof: "Employment: AI Calling Assistant at ChildLife Foundation (a voice agent automating a healthcare intake step, in UAT). Personal project: FlashCraft (on-device OCR + LLM topic extraction)."
  },
  {
    title: "Backend & Business Systems",
    tagline: "Reliable APIs and data models that business software runs on.",
    icon: ServerCog,
    items: ["Custom APIs and backend systems", "Database-driven applications", "Business software integration"],
    proofLabel: "Related experience",
    proof: "Personal projects: ApplyFlow AI (ASP.NET Core + PostgreSQL) and Mosque Locator (Express + MongoDB geospatial). Final year project: CropGuard AI (ASP.NET Core 10 + SQL Server, background jobs)."
  },
  {
    title: "AI & System Integration",
    tagline: "Add AI to the software a business already uses, without replacing it.",
    icon: Workflow,
    items: ["AI integration with existing software", "ERP/CRM and database integrations", "Automated data processing workflows"],
    proofLabel: "Related experience",
    proof: "Employment: AI Calling Assistant at ChildLife Foundation (integrated with an existing EMR through its REST API). Final year project: CropGuard AI (.NET backend calling a Python ML service). ERP/CRM integration is offered as a capability, not a past project."
  }
];

export const solutionExample = {
  eyebrow: "One example of document automation",
  title: "Logistics Document Automation",
  badge: "Proposed solution · not a completed client project",
  problem:
    "Shipping teams check Commercial Invoices, Packing Lists and Bills of Lading against each other by hand. A mismatch in quantity, weight or consignee can delay clearance.",
  steps: [
    { title: "Collect", detail: "Upload the Commercial Invoice, Packing List and Bill of Lading (PDF or scan)." },
    {
      title: "Extract",
      detail:
        "OCR plus an LLM with structured output pulls key fields: invoice and B/L numbers, shipper and consignee, goods descriptions, quantities, package counts, gross and net weights, and the HS codes as written on each document."
    },
    { title: "Compare", detail: "The system cross-checks matching fields across the three documents." },
    { title: "Flag", detail: "Each mismatch is highlighted with the values from each document." },
    {
      title: "Review",
      detail:
        "A person reviews every document and approves or corrects each flagged field. HS codes are shown as extracted values, not classified or confirmed by AI. Human review is mandatory."
    },
    { title: "Export", detail: "Approved data goes out as JSON/CSV or through an API into the company's existing system." }
  ],
  stack: ["Python (FastAPI)", "OCR", "LLM with structured output", "C# (ASP.NET Core)", "SQL Server"],
  closing:
    "The same extract → compare → review pattern fits purchase orders and invoices, insurance claims, onboarding documents and other document-heavy workflows."
};

export const architectureGallery: ArchitectureItem[] = [
  {
    title: "AI Calling Pipeline",
    description: "How one intake call flows from the EMR queue to a finished English summary, in real time.",
    nodes: ["EMR Queue", "Worker", "Phone Call", "WebSocket Media Server", "Speech to Text", "Azure OpenAI", "Text to Speech", "EMR Summary"]
  },
  {
    title: "CropGuard Scan Pipeline",
    description: "Frames from a phone become confirmed findings with a severity grade.",
    nodes: ["Phone Frames", "Blur + Duplicate Filter", "YOLO11n (ONNX)", "Crop Filter", "Multi-frame Confirm", "XGBoost Severity"]
  },
  {
    title: "Scan Jobs and SMS Outbox",
    description: "CropGuard's backend design: uploads return immediately, a worker processes scans, and it queues SMS alerts with retry handling; SMS provider integration is pending.",
    nodes: ["Upload", "Queued Scan", "202 Accepted", "Background Worker", "ML Service", "Findings", "SMS Outbox + Retries"]
  },
  {
    title: "Clean Architecture in .NET",
    description: "Domain rules in the core, data access in infrastructure, HTTP at the edge.",
    nodes: ["Controller", "Service", "Core Domain", "EF Core", "SQL Server"]
  },
  {
    title: "Authentication Flow",
    description: "JWT identity with role checks in front of protected resources.",
    nodes: ["Login", "Password Hash Check", "JWT Issue", "Role Policy", "Protected API"]
  },
  {
    title: "ApplyFlow Layered Monolith",
    description: "One ASP.NET Core API in Controllers, Services and EF Core layers, with only the Python AI matching service kept separate.",
    nodes: ["Next.js UI", "ASP.NET Controllers", "Services", "EF Core", "PostgreSQL", "Python AI Service"]
  }
];

export const achievements = [
  { title: "CGPA 3.59 / 4.00", detail: "BS Software Engineering, Muhammad Ali Jinnah University, expected January 2027.", icon: GraduationCap },
  { title: "4x Merit Scholarship", detail: "Recognized for sustained academic performance.", icon: Trophy },
  { title: "2x Director's Award", detail: "Awarded for exceptional project contributions.", icon: Trophy },
  { title: "Highest Semester GPA: 3.9", detail: "Earned in the Spring 2024 semester.", icon: Activity }
];

export const techIcons = [
  SiPython,
  SiSharp,
  SiDotnet,
  SiFastapi,
  SiPytorch,
  SiOpencv,
  SiOnnx,
  SiPytest,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiDocker,
  SiGit
];
