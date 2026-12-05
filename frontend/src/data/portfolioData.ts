import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  ProfileIdentity,
  ProjectItem,
  ResearchPublication,
  SkillGroup,
  TechProofItem,
} from '../types/portfolio';

export const navItems: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const profileIdentity: ProfileIdentity = {
  name: 'Ujjwal Pradip Patil',
  monogram: 'UP',
  brand: 'ujjwal.ai',
  title: 'PYTHON DEVELOPER | GENERATIVE AI | LLM APPLICATIONS',
  headline: 'Building practical Python backends, RAG pipelines, and LLM applications.',
  heroSummary:
    '2026 Computer Engineering graduate with project-based experience building Python backend APIs, Retrieval-Augmented Generation (RAG) workflows, and LLM-powered applications using Flask, FastAPI, LangChain, and Hugging Face. Seeking a junior opportunity as a Python Backend Developer, Junior Generative AI Engineer, or LLM Application Developer.',
  location: 'Pune, Maharashtra, India',
  email: 'ujjwalpatil163@gmail.com',
  phone: '+91 8329426463',
  linkedinUrl: 'https://www.linkedin.com/in/ujjwalpatil-ai',
  githubUrl: 'https://github.com/UjjwalPatil01',
  huggingfaceUrl: 'https://huggingface.co/ujjwalpatil',
  resumePath: '/resume.pdf',
  careerObjective:
    'Computer Engineering graduate (2022–2026) seeking an entry-level Python Backend Developer, Junior Generative AI Engineer, or LLM Application Developer role to build reliable backend services and practical AI-powered applications.',
  aboutParagraphs: [
    'I am a 2026 Bachelor of Engineering graduate in Computer Engineering from S.S.B.T.\'s College of Engineering & Technology (CGPA: 7.69), based in Pune, Maharashtra. My focus is on building practical Python backend services and Generative AI applications that solve real-world problems.',
    'Across my individual and team projects, I have built a Retrieval-Augmented Generation (RAG) PDF question-answering pipeline using LangChain, Sentence Transformers, and FAISS; developed an AI code reviewer with Flask, Google Gemini, Celery, Redis, JWT authentication, and SQLite; and contributed asynchronous FastAPI inference services and Supabase PostgreSQL persistence for a multilingual NLP application.',
    'I prioritize clean REST API contracts, schema validation with Pydantic, containerized Docker environments, and context-grounded LLM outputs. I am seeking a junior engineering role where I can contribute to production Python backends and LLM-powered products.',
  ],
  aboutHighlights: [
    {
      label: 'Primary Focus',
      value: 'Python Backend & LLM Applications',
      detail: 'Flask, FastAPI, RAG, LangChain, Google Gemini API, SQL',
    },
    {
      label: 'Degree & Graduation',
      value: 'B.E. Computer Engineering (2022–2026)',
      detail: 'S.S.B.T.\'s College of Engineering & Technology | CGPA: 7.69',
    },
    {
      label: 'Verified Assessment',
      value: '93.99% in Python (TCS iON NQT–IT)',
      detail: '74.05% Overall NQT Score | Sep 2026',
    },
    {
      label: 'Published Paper',
      value: 'IJSCI Publication (May 2026)',
      detail: 'Regional-language mental health NLP using XLM-RoBERTa',
    },
  ],
};

export const techProofItems: TechProofItem[] = [
  { name: 'Python', category: 'Core Language', tag: 'Backend & AI' },
  { name: 'Flask & FastAPI', category: 'Backend APIs', tag: 'REST & Async' },
  { name: 'LangChain & RAG', category: 'Retrieval QA', tag: 'Context Grounding' },
  { name: 'Google Gemini', category: 'LLM Integration', tag: 'Structured Output' },
  { name: 'Hugging Face', category: 'Transformers', tag: 'Embeddings & LLMs' },
  { name: 'FAISS', category: 'Vector Search', tag: 'Similarity Index' },
  { name: 'SQL & Supabase', category: 'Persistence', tag: 'SQLite & PostgreSQL' },
  { name: 'Docker', category: 'Containerization', tag: 'Docker Compose' },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: 'docuchat',
    slug: 'docuchat',
    title: 'DocuChat',
    subtitle: 'RAG Document Q&A Assistant',
    category: 'Python • LangChain • FAISS • Hugging Face',
    featured: true,
    isTeamProject: false,
    roleLabel: 'Individual Project — End-to-End RAG Pipeline',
    accentColor: 'cyan',
    diagramType: 'docuchat',
    summary:
      'A Retrieval-Augmented Generation (RAG) application in Python that enables users to upload PDF documents, index semantic embeddings in FAISS, and ask natural-language questions to receive context-grounded answers with source-page references.',
    problemStatement:
      'Finding exact answers inside lengthy technical or academic PDFs manually is slow, while prompting general-purpose LLMs without document context risks ungrounded or hallucinated answers lacking page references.',
    whatItDoes:
      'Lets users upload PDF documents through a Streamlit interface, extracts and chunks text while keeping page metadata intact, searches relevant passages using semantic vector similarity, and generates answers grounded in those retrieved chunks with explicit source-page citations.',
    technicalApproach:
      'Built in Python with LangChain (langchain, langchain-community, langchain-huggingface, langchain-text-splitters). Uses PyPDFLoader for page-aware PDF extraction, RecursiveCharacterTextSplitter for overlapping chunks, Sentence Transformers (all-MiniLM-L6-v2) for dense embeddings, FAISS (faiss-cpu) for vector similarity search, and Hugging Face language models (HuggingFaceEndpoint) via grounded LangChain prompt templates in Streamlit.',
    myContribution: [
      'Developed a RAG application in Python enabling users to query uploaded PDF documents using natural language.',
      'Implemented PDF text extraction (PyPDFLoader), overlapping text chunking (RecursiveCharacterTextSplitter), semantic embeddings (Sentence Transformers), and FAISS-based similarity search.',
      'Integrated Hugging Face language models through LangChain to generate context-grounded responses with source-page references in a Streamlit interface.',
    ],
    engineeringDecisions: [
      'Used overlapping recursive chunking (RecursiveCharacterTextSplitter) to avoid cutting off sentence or paragraph context across chunk boundaries.',
      'Paired local all-MiniLM-L6-v2 embeddings with an in-memory FAISS index for fast similarity retrieval without external vector-database setup overhead.',
      'Preserved originating page numbers in chunk metadata so every generated response displays verifiable source-page references.',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'PDF Text Extraction',
        description:
          'Users upload a PDF in Streamlit; PyPDFLoader extracts page text while preserving page-number metadata.',
        tech: 'PyPDFLoader • pypdf',
      },
      {
        step: '02',
        title: 'Overlapping Text Chunking',
        description:
          'Splits extracted pages into overlapping chunks with RecursiveCharacterTextSplitter so context across boundaries stays intact.',
        tech: 'LangChain Text Splitters',
      },
      {
        step: '03',
        title: 'Semantic Embeddings & FAISS Index',
        description:
          'Encodes chunks into dense vectors using Sentence Transformers (all-MiniLM-L6-v2) and indexes them in FAISS for top-k similarity search.',
        tech: 'Sentence Transformers • FAISS',
      },
      {
        step: '04',
        title: 'Grounded LLM Generation',
        description:
          'Passes retrieved chunks into a LangChain prompt for Hugging Face LLMs to synthesize context-grounded answers with page citations.',
        tech: 'LangChain • Hugging Face • Streamlit',
      },
    ],
    verifiedStack: [
      'Python',
      'LangChain',
      'Hugging Face',
      'Sentence Transformers',
      'FAISS',
      'PyPDFLoader',
      'Streamlit',
    ],
    liveUrl: null,
    liveStatusNote:
      'Repository-only project (designed for local Streamlit execution); full source code and setup instructions are available on GitHub.',
    githubUrl: 'https://github.com/UjjwalPatil01/docuchat',
  },
  {
    id: 'codenova',
    slug: 'codenova',
    title: 'CodeNova',
    subtitle: 'AI-Powered Code Reviewer',
    category: 'Python • Flask • Google Gemini • Celery & Redis',
    featured: true,
    isTeamProject: false,
    roleLabel: 'Individual Project — Full-Stack Flask & LLM Application',
    accentColor: 'blue',
    diagramType: 'codenova',
    summary:
      'An AI-powered code review web application built with Python Flask, Google Gemini API, Celery, Redis, SQLite, and a React + Vite + Monaco Editor frontend, featuring JWT authentication, bcrypt password hashing, and containerized Docker Compose services.',
    problemStatement:
      'Developers iterating on code need fast, structured feedback on bugs, security issues, and maintainability improvements, along with persistent review history and non-blocking execution for LLM analysis requests.',
    whatItDoes:
      'Provides an authenticated web workspace (JWT + bcrypt) where developers write or paste code in an embedded Monaco Editor, trigger asynchronous AI code reviews handled by Celery and Redis workers using Google Gemini, inspect structured Pydantic-validated feedback, and browse past reviews saved in SQLite.',
    technicalApproach:
      'Uses a React + Vite + Monaco Editor frontend paired with a Python Flask backend API. Authentication uses JWT tokens and bcrypt password hashing. Code review requests are validated with Pydantic, queued asynchronously through Redis and Celery workers, analyzed via Google Gemini API (google-generativeai), persisted in SQLite for review history, and containerized using Docker Compose.',
    myContribution: [
      'Built an AI-powered code review application using Python Flask and Google Gemini API to generate structured source-code analysis and improvement suggestions.',
      'Implemented asynchronous review workflows using Celery and Redis, with JWT authentication, bcrypt password hashing, Pydantic validation, and SQLite-backed review history.',
      'Integrated a React + Vite + Monaco Editor coding interface and containerized the application services using Docker and Docker Compose (deployed on Render).',
    ],
    engineeringDecisions: [
      'Offloaded LLM review execution to Celery workers backed by Redis so API request handlers remain responsive under longer Gemini completions.',
      'Enforced Pydantic schemas on AI responses to turn LLM output into structured findings (bugs, security risks, optimizations) rather than raw unstructured text.',
      'Secured user sessions and saved review history using JWT authentication, bcrypt password hashing, and SQLite storage packaged with Docker Compose.',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Authenticated Monaco Editor UI',
        description:
          'Users sign in via JWT-backed authentication and submit source code from the React + Vite + Monaco Editor workspace.',
        tech: 'React • Vite • Monaco Editor • JWT',
      },
      {
        step: '02',
        title: 'Flask API & Async Queue Dispatch',
        description:
          'Flask API validates inputs, verifies user credentials (bcrypt/JWT), and dispatches review jobs to a Redis-backed Celery queue.',
        tech: 'Python • Flask • Redis • Celery',
      },
      {
        step: '03',
        title: 'Google Gemini Analysis & Pydantic Validation',
        description:
          'Celery worker prompts the Google Gemini API and validates structured bugs, security checks, and refactoring suggestions via Pydantic.',
        tech: 'Google Gemini API • Pydantic',
      },
      {
        step: '04',
        title: 'SQLite History & Docker Deployment',
        description:
          'Stores completed reviews in SQLite for history tracking and returns structured insights; services are packaged with Docker Compose.',
        tech: 'SQLite • Docker • Render',
      },
    ],
    verifiedStack: [
      'Python',
      'Flask',
      'Google Gemini',
      'Pydantic',
      'React',
      'Vite',
      'Monaco Editor',
      'SQLite',
      'Redis',
      'Celery',
      'JWT',
      'bcrypt',
      'Docker',
    ],
    liveUrl: 'https://codenova-ui.onrender.com/',
    githubUrl: 'https://github.com/UjjwalPatil01/ai-code-reviewer',
  },
  {
    id: 'moodmate',
    slug: 'moodmate',
    title: 'MoodMate',
    subtitle: 'Multilingual NLP Sentiment Analysis (Team Project)',
    category: 'Python • FastAPI • XLM-RoBERTa • Supabase',
    featured: true,
    isTeamProject: true,
    roleLabel: 'Team Project — Backend, Model Integration & Database',
    accentColor: 'violet',
    diagramType: 'moodmate',
    summary:
      'A team-built multilingual NLP sentiment analysis and mental well-being platform supporting Marathi, Hindi, and English text, where I built asynchronous FastAPI services, integrated the team\'s trained XLM-RoBERTa model, and connected Supabase authentication and PostgreSQL persistence.',
    problemStatement:
      'Most sentiment analysis tools are built primarily for English and struggle with regional Indian languages such as Marathi and Hindi or code-mixed text in everyday well-being reflections.',
    whatItDoes:
      'Allows authenticated users to submit journal entries or text in Marathi, Hindi, or English, runs transformer-based sentiment classification in real time, and stores user mood history in PostgreSQL for trend visualization.',
    technicalApproach:
      'Decoupled client-server architecture: the React + TypeScript frontend sends authenticated requests to an asynchronous Python FastAPI backend. My backend layer validates payloads with Pydantic, executes inference through the team\'s fine-tuned XLM-RoBERTa model (PyTorch + Hugging Face Transformers), and connects to Supabase authentication and PostgreSQL persistence.',
    myContribution: [
      'Contributed to backend development through asynchronous FastAPI services for text-based sentiment analysis and integration of the team\'s trained XLM-RoBERTa transformer model.',
      'Worked on Pydantic request validation and model-inference workflows returning structured sentiment analysis results.',
      'Integrated Supabase authentication and PostgreSQL data services for user-related application workflows.',
    ],
    engineeringDecisions: [
      'Isolated transformer inference behind asynchronous FastAPI endpoints with Pydantic schema validation for consistent JSON contracts.',
      'Integrated Supabase authentication and PostgreSQL persistence so user mood records stay scoped to authenticated sessions.',
      'Applied endpoint rate limiting (SlowAPI) to protect PyTorch transformer inference routes from excessive bursts.',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Authenticated Multilingual Input',
        description:
          'User submits Marathi, Hindi, or English text from the React + TypeScript UI along with a Supabase session token.',
        tech: 'React • TypeScript • Supabase Auth',
      },
      {
        step: '02',
        title: 'Async FastAPI & Request Validation',
        description:
          'Asynchronous FastAPI service checks rate limits and validates incoming text payloads using Pydantic schemas.',
        tech: 'Python • FastAPI • Pydantic',
      },
      {
        step: '03',
        title: 'XLM-RoBERTa Model Inference',
        description:
          'Runs forward inference on the team\'s trained XLM-RoBERTa transformer model via Hugging Face Transformers and PyTorch.',
        tech: 'XLM-RoBERTa • Hugging Face • PyTorch',
      },
      {
        step: '04',
        title: 'PostgreSQL Persistence & Response',
        description:
          'Persists structured sentiment results in Supabase PostgreSQL and returns classification output to the client.',
        tech: 'Supabase • PostgreSQL',
      },
    ],
    verifiedStack: [
      'Python',
      'FastAPI',
      'Hugging Face Transformers',
      'XLM-RoBERTa',
      'PyTorch',
      'Pydantic',
      'Supabase',
      'PostgreSQL',
      'React',
      'TypeScript',
    ],
    liveUrl: 'https://mood-mate-web-app.vercel.app/',
    githubUrl: 'https://github.com/MoodMate-WebApp/MoodMate-WebApp',
  },
];

export const secondaryProjects: ProjectItem[] = [
  {
    id: 'smart-task-manager',
    slug: 'smart-task-manager',
    title: 'Smart Task Manager',
    subtitle: 'AI-Assisted Task Priority & Productivity Web App',
    category: 'Python • Flask • Google Gemini API',
    featured: false,
    isTeamProject: false,
    roleLabel: 'Individual Project',
    accentColor: 'cyan',
    summary:
      'A Python and Flask task management web application featuring CRUD workflows, completion stats, category filtering, and AI-assisted priority classification (High / Medium / Low) via Google Gemini with JSON persistence.',
    problemStatement:
      'Basic to-do apps rely solely on manual prioritization when managing competing daily tasks.',
    whatItDoes:
      'Supports creating, editing, completing, and filtering tasks with automated priority classification powered by Google Gemini and lightweight local JSON storage (tasks.json).',
    technicalApproach:
      'Built with Python Flask, google-generativeai (Google Gemini API), and responsive HTML5/CSS3 templates hosted on Render.',
    myContribution: [
      'Implemented CRUD task routes in Flask with JSON persistence and task completion analytics.',
      'Integrated Google Gemini API to classify task priority automatically from task descriptions.',
    ],
    engineeringDecisions: [
      'Used structured JSON persistence for lightweight setup and zero-dependency local execution.',
    ],
    workflowSteps: [],
    verifiedStack: ['Python', 'Flask', 'Google Gemini API', 'JSON Storage', 'HTML5 / CSS3', 'Render'],
    liveUrl: 'https://smart-task-manager-ri8k.onrender.com/',
    githubUrl: 'https://github.com/UjjwalPatil01/smart-task-manager',
  },
  {
    id: 'virtual-herbal-garden',
    slug: 'virtual-herbal-garden',
    title: '3D Virtual Herbal Garden Hub',
    subtitle: 'Interactive Botanical Exploration Web App',
    category: 'HTML5 • CSS3 • JavaScript',
    featured: false,
    isTeamProject: false,
    roleLabel: 'Web Application Project',
    accentColor: 'blue',
    summary:
      'An interactive web catalog hosted on Netlify organizing medicinal, culinary, and aromatic herbs across 9 botanical categories with an embedded assistant widget.',
    problemStatement:
      'Botanical and herbal references are often scattered across static text pages that are hard to browse.',
    whatItDoes:
      'Presents herbs and remedies across 9 browsable categories with responsive navigation and an interactive assistant widget.',
    technicalApproach:
      'Built with semantic HTML5, responsive CSS3 layouts, and client-side JavaScript deployed on Netlify.',
    myContribution: [
      'Built the responsive multi-category botanical catalog interface, navigation flows, and assistant integration.',
    ],
    engineeringDecisions: [
      'Organized plant entries into 9 distinct categories for straightforward filtering and mobile usability.',
    ],
    workflowSteps: [],
    verifiedStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Netlify'],
    liveUrl: 'https://virtual-herbal-garden-hub.netlify.app/',
    githubUrl: null,
  },
  {
    id: 'student-admission-portal',
    slug: 'student-admission-portal',
    title: 'Student Admission Management System',
    subtitle: 'Full-Stack Admission & Enrollment Portal',
    category: 'ASP.NET Core 9 • EF Core • SQL Server',
    featured: false,
    isTeamProject: false,
    roleLabel: 'Supporting Full-Stack Project',
    accentColor: 'violet',
    summary:
      'A full-stack admission management portal built with ASP.NET Core 9 MVC, Web API, Entity Framework Core (Code-First), Microsoft SQL Server, and React components for candidate tracking.',
    problemStatement:
      'Manual spreadsheet tracking for student admissions and branch allocation leads to inconsistent records.',
    whatItDoes:
      'Supports candidate application submission, engineering branch filtering, fee status tracking, and enrollment analytics.',
    technicalApproach:
      'Uses ASP.NET Core 9 MVC and Web API endpoints backed by Entity Framework Core Code-First migrations on SQL Server, paired with a React.js frontend component.',
    myContribution: [
      'Implemented relational models with Entity Framework Core Code-First migrations, REST controllers, and candidate filtering.',
    ],
    engineeringDecisions: [
      'Used Code-First EF Core migrations with SQL Server to maintain relational integrity across student and branch records.',
    ],
    workflowSteps: [],
    verifiedStack: ['ASP.NET Core 9 MVC', 'Web API', 'Entity Framework Core', 'SQL Server', 'React.js'],
    liveUrl: null,
    githubUrl: 'https://github.com/UjjwalPatil01/student-admission-portal',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used across backend services, AI apps, and coursework',
    iconName: 'Code2',
    skills: [
      { name: 'Python', context: 'Primary language for backend APIs, RAG pipelines & LLM apps (93.99% NQT)' },
      { name: 'SQL', context: 'Relational queries, schema design & database persistence' },
      { name: 'Java', context: 'Core object-oriented programming & academic coursework' },
      { name: 'C# (Basics)', context: 'Foundational syntax and object-oriented programming basics' },
    ],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    subtitle: 'API frameworks, schema validation, and asynchronous execution',
    iconName: 'Server',
    skills: [
      { name: 'Flask', context: 'REST APIs, JWT auth, bcrypt hashing & Celery integration (CodeNova)' },
      { name: 'FastAPI', context: 'Asynchronous backend services & transformer inference routes (MoodMate)' },
      { name: 'REST APIs', context: 'Clean endpoint contracts, status handling & frontend integration' },
      { name: 'Pydantic', context: 'Request validation & structured JSON outputs for LLM responses' },
      { name: 'Asynchronous Programming', context: 'Non-blocking FastAPI routes & background worker flows' },
    ],
  },
  {
    id: 'generative-ai-llm',
    title: 'Generative AI & LLM',
    subtitle: 'Retrieval-augmented workflows, orchestration, and structured prompting',
    iconName: 'BrainCircuit',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)', context: 'End-to-end PDF Q&A grounding pipeline in DocuChat' },
      { name: 'LangChain', context: 'Document loaders, recursive splitters & retrieval chains' },
      { name: 'Hugging Face', context: 'LLM inference endpoints & pretrained transformer models' },
      { name: 'Google Gemini API', context: 'Structured code analysis (CodeNova) & task priority classification' },
      { name: 'Prompt Engineering', context: 'AWS certified; context-grounded & schema-constrained prompting' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational persistence, local storage, and managed cloud auth/DB',
    iconName: 'Database',
    skills: [
      { name: 'SQLite', context: 'Review history persistence in CodeNova & portfolio contact API' },
      { name: 'PostgreSQL', context: 'Relational user and sentiment data storage in MoodMate' },
      { name: 'Supabase', context: 'Authentication workflows, PostgreSQL access & Row-Level Security' },
    ],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    subtitle: 'Interfaces built to deliver and test AI and backend applications',
    iconName: 'Layout',
    skills: [
      { name: 'React', context: 'CodeNova interface (with Monaco Editor) and this portfolio' },
      { name: 'TypeScript', context: 'Type-safe frontend components and API client contracts' },
      { name: 'HTML5 & CSS3', context: 'Semantic markup, responsive layouts & internship deliverables' },
      { name: 'Tailwind CSS', context: 'Utility-first styling for clean, responsive web interfaces' },
    ],
  },
  {
    id: 'tools-deployment',
    title: 'Tools, Deployment & Project Exposure',
    subtitle: 'Developer workflow tools and project-level ML/queue technologies',
    iconName: 'Wrench',
    skills: [
      { name: 'Git & GitHub', context: 'Version control, branch workflows & collaborative commits' },
      { name: 'Docker & Docker Compose', context: 'Containerized backend, worker & frontend services' },
      { name: 'Streamlit & Postman', context: 'Interactive RAG UI (DocuChat) & REST API testing' },
      { name: 'PyTorch & Transformers (Project Exposure)', context: 'Model inference integration for XLM-RoBERTa in MoodMate' },
      { name: 'Sentence Transformers & FAISS (Project Exposure)', context: 'Dense embeddings & vector similarity search in DocuChat' },
      { name: 'Redis & Celery (Project Exposure)', context: 'Asynchronous background job queue for CodeNova reviews' },
    ],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: 'codsoft-intern',
    role: 'Web Development Intern',
    company: 'CodSoft',
    location: 'Remote',
    period: 'June 2025 (01/06/2025 – 30/06/2025)',
    type: 'Internship',
    certificateUrl: 'https://drive.google.com/file/d/1lTALvPOyoUkAUFBKGIt5xG4LVyw_gurJ/view?usp=drive_link',
    summary:
      'Completed a one-month remote Web Development Internship focused on building responsive web components, connecting frontend interfaces with backend REST APIs, and following an organized Git/GitHub workflow.',
    achievements: [
      'Developed responsive web components and integrated frontend interfaces with backend REST APIs during a remote development internship.',
      'Used Git and GitHub to manage code changes, maintain version history, and follow an organized development workflow.',
      'Troubleshot frontend integration issues and refined web components to improve cross-browser compatibility and interface stability.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'REST API Integration', 'Responsive Web Design', 'Git & GitHub'],
  },
];

export const educationItems: EducationItem[] = [
  {
    id: 'be-computer-engineering',
    degree: 'Bachelor of Engineering in Computer Engineering',
    institution: "S.S.B.T.'s College of Engineering & Technology",
    location: 'Jalgaon, Maharashtra, India',
    period: '2022 – 2026',
    cgpa: '7.69 / 10.0',
    highlights: [
      'Core coursework in Data Structures & Algorithms, Database Management Systems, Operating Systems, Software Engineering, and Artificial Intelligence.',
      'Built practical Python backend and Generative AI applications spanning RAG document Q&A (DocuChat) and AI code review (CodeNova).',
      'Co-authored and published an undergraduate paper in May 2026 on regional-language mental health sentiment detection using XLM-RoBERTa.',
    ],
  },
];

export const certificationItems: CertificationItem[] = [
  {
    id: 'tcs-ion-nqt',
    name: 'TCS iON NQT–IT — Python Programming',
    issuer: 'TCS iON',
    date: 'Issued: September 2026 (Exam: August 2026)',
    category: 'assessment',
    categoryLabel: 'Assessment / Scorecard',
    badgeText: 'Python Score: 93.99%',
    description:
      'National standardized assessment evaluating Foundation aptitude (Numerical, Verbal, Reasoning: 73.12%), Advanced Quantitative/Reasoning, and Hands-On Python Programming.',
    metrics: [
      'Python Programming Score: 93.99% (563.96 / 600)',
      'Overall NQT Score: 74.05% (2221.36 / 3000)',
    ],
    credentialUrl: 'https://drive.google.com/file/d/1MZQkSTr_mH8i-ZTkD7gEzNJ6g85P0qMB/view?usp=drive_link',
    actionLabel: 'View Scorecard',
  },
  {
    id: 'aws-prompt-engineering',
    name: 'Foundations of Prompt Engineering',
    issuer: 'AWS Training & Certification',
    date: 'Issued: September 2026 (Completed Sep 12, 2026)',
    category: 'certification',
    categoryLabel: 'Training / Certificate',
    badgeText: 'Generative AI',
    description:
      'Covers core prompt engineering principles including zero-shot and few-shot prompting, context grounding, and mitigating LLM hallucinations.',
    credentialUrl: 'https://drive.google.com/file/d/1_7bYRKiegAxr77kyjaRfu9_iR-dtLF0S/view?usp=drive_link',
    actionLabel: 'View Certificate',
  },
  {
    id: 'freecodecamp-rwd',
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'Issued: October 25, 2023',
    category: 'certification',
    categoryLabel: 'Course / Certification',
    badgeText: '~300 Hours Coursework',
    description:
      'Verified developer coursework covering semantic HTML5, CSS Grid and Flexbox layouts, web accessibility practices, and responsive design patterns.',
    credentialUrl: 'https://drive.google.com/file/d/1-psZoAkYIDwFPMrPV3lNDpLMf8rwFaHB/view?usp=drive_link',
    actionLabel: 'View Certificate',
  },
  {
    id: 'nptel-c-programming',
    name: 'C Programming',
    issuer: 'NPTEL — IIT Kanpur (Funded by MoE, Govt. of India)',
    date: 'Jan – Mar 2023 (8-Week Course)',
    category: 'certification',
    categoryLabel: 'Course / Certification',
    badgeText: 'Elite Certification (63%)',
    description:
      'Proctored IIT Kanpur course (Introduction to Programming in C) covering procedural programming, pointers, memory management, arrays, structures, and algorithmic problem solving.',
    credentialUrl: 'https://drive.google.com/file/d/199TlJQY69D1VRpCDb96kwq1GwfGGsUpc/view?usp=drive_link',
    actionLabel: 'View Certificate',
  },
  {
    id: 'codsoft-certificate',
    name: 'Web Development Intern',
    issuer: 'CodSoft',
    date: 'Issued: July 3, 2025 (June 2025 Cohort)',
    category: 'internship',
    categoryLabel: 'Internship Certificate',
    badgeText: 'Internship Credential',
    description:
      'Awarded upon completion of the June 2025 remote Web Development Internship covering responsive component development and REST API integration.',
    credentialUrl: 'https://drive.google.com/file/d/1lTALvPOyoUkAUFBKGIt5xG4LVyw_gurJ/view?usp=drive_link',
    actionLabel: 'View Certificate',
  },
];

export const researchPublication: ResearchPublication = {
  title: 'AI-Driven Mental Health Detection from Social Media Posts in a Regional Language',
  venue: 'International Journal of Scientific Research in Computer Science & Engineering (IJSCI)',
  venueDocumentedHeader: 'International Journal of Sciences and Innovation Engineering (IJSCI)',
  publicationDate: 'May 15, 2026',
  volumeIssue: 'Volume 3, Issue 5 (May 2026)',
  pages: 'pp. 632–640',
  eissn: 'E-ISSN: 3049-0251',
  doiPrefix: 'https://doi.org/10.70849/ijsci',
  authors:
    'Ujjwal Patil, Rohan Baviskar, Aayushi Chaudhari, Harshada Bodavde, Dr. Akash D. Waghmare',
  correspondingAuthor: 'Ujjwal Pradip Patil (First & Corresponding Author)',
  paperUrl: 'https://drive.google.com/file/d/1m1seH4rRbHPOUZwkV8OzETIHUjNTpPrJ/view?usp=drive_link',
  certificateUrl: 'https://drive.google.com/file/d/1VgQm0vmIqzLZol7o3Z0mS64PRc29boZT/view?usp=drive_link',
  abstractSummary:
    'Undergraduate team study exploring a multilingual NLP pipeline for classifying sentiment and mental well-being indicators in Marathi social media text. Using Selective Layer Freezing (SLF) on XLM-RoBERTa-Large, the model was adapted to handle Marathi morphology and English-Marathi code-mixing while lowering training overhead.',
  methodologyHighlights: [
    'Adapted XLM-RoBERTa-Large with Selective Layer Freezing (SLF) to train on commodity hardware without full-model fine-tuning.',
    'Evaluated on the MahaSent Marathi sentiment dataset, achieving a reported validation accuracy of 84.80% (±0.18).',
    'Analyzed model error cases including sarcasm, double negations, and Marathi-English code-mixed posts.',
  ],
  keywords: [
    'Mental Health Detection',
    'Multilingual NLP',
    'XLM-RoBERTa',
    'Selective Layer Freezing',
    'Marathi Text Classification',
  ],
};
