import policyPalImage from "../Images_for_projects/PolicyPal.png";
import catalystImage from "../Images_for_projects/Catalyst.png";
import autoMlImage from "../Images_for_projects/AutoMl.png";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  date?: string;
  location?: string;
  summary: string;
  points: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  note: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  blurb: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  outcome?: string;
  technologies: string[];
  github: string;
  live?: string;
  visual:
    | "policypal"
    | "catalyst"
    | "voice"
    | "sentinel"
    | "fake"
    | "facekey"
    | "automl";
  image: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  dates: string;
  metric?: string;
}

export interface Achievement {
  title: string;
  organization: string;
  date?: string;
  description: string;
}

export const person = {
  firstName: "PURNIMA",
  fullName: "Purnima Sahoo",
  email: "purnimajagganathsahoo@gmail.com",
  linkedin: "https://linkedin.com/in/purnima-sahoo-61a566252/",
  github: "https://github.com/Purnima2004",
  role: "AI / ML ENGINEER",
  tagline: "BUILDING INTELLIGENT SYSTEMS, AGENTS & EXPERIENCES",
  availability:
    "Open to roles in AI/ML engineering, generative AI, intelligent systems, and software engineering.",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: person.github },
  { label: "LinkedIn", href: person.linkedin },
  { label: "Email", href: `mailto:${person.email}` },
];

export const aboutCopy =
  "I'm a Computer Science graduate from VIT. I build AI systems that connect retrieval, reasoning, and real-world interaction. My work lives where machine learning, generative AI, and product engineering meet: RAG pipelines, multi-agent workflows, and interfaces people can actually use. I care about grounded answers, constrained reasoning, and systems that still work outside a notebook.";

export const marqueeRowOne = [
  "ARTIFICIAL INTELLIGENCE",
  "MACHINE LEARNING",
  "RAG SYSTEMS",
  "AI AGENTS",
  "LANGCHAIN",
  "LANGGRAPH",
  "PYTHON",
];

export const marqueeRowTwo = [
  "TENSORFLOW",
  "COMPUTER VISION",
  "REACT",
  "DOCKER",
  "GEMINI",
  "PROMPT ENGINEERING",
  "DEEP LEARNING",
];

export const experience: ExperienceItem[] = [
  {
    id: "airdawg",
    role: "AI Benchmark Engineer",
    company: "AirDawg Labs",
    date: "June 2026 to Present",
    summary:
      "I design benchmark tasks and evaluation datasets that test how well advanced models reason, write code, and solve hard problems.",
    points: [
      "Designed complex benchmark tasks and high-quality evaluation datasets to assess and improve reasoning, coding, and problem-solving in advanced AI models.",
      "Built realistic programming and system-level tasks with Python, Linux CLI, and Docker so evaluation happens in reproducible, production-like environments.",
      "Ran, validated, and refined tasks on the evaluation platform by catching failure cases, raising task quality, and keeping annotation standards high.",
      "Helped models get better at hard real-world problems by building the tasks and datasets used to evaluate them.",
    ],
    technologies: ["Python", "Linux CLI", "Docker"],
  },
  {
    id: "algouniversity",
    role: "SWE Co-Op Intern",
    company: "AlgoUniversity (YC S21)",
    summary:
      "Built the production path for an online judge: sandboxed execution, evaluation, and Gemini-assisted code feedback.",
    points: [
      "Shipped a scalable online judge for writing, compiling, and executing code with automated multi-test-case evaluation and verdicts.",
      "Designed SQLite schemas through Django ORM with validation spanning frontend forms and backend models.",
      "Containerized sandboxed code execution with Docker so untrusted submissions stay isolated.",
      "Deployed to AWS EC2 behind Nginx with SSL termination, static-file handling, and production routing.",
      "Integrated Google Gemini for code analysis and feedback across 3 languages, with average submission latency around 5 seconds.",
    ],
    technologies: ["Django", "SQLite", "Docker", "AWS EC2", "Nginx", "Gemini"],
  },
  {
    id: "linux-club",
    role: "Research and Development Lead",
    company: "Linux Club, Cyber Warriors Club",
    date: "Jan 2024 to Dec 2024",
    summary:
      "Led cross-functional R&D across student engineering teams, from planning and review through delivery.",
    points: [
      "Spearheaded R&D initiatives across 2+ teams, coordinating technical work and project execution.",
      "Reviewed weekly performance reports and audience data to plan monthly content calendars.",
      "Ran bi-weekly meetings to track milestones, surface bottlenecks, and close them.",
    ],
    technologies: ["Leadership", "R&D", "Project Coordination"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "ml",
    label: "AI / Machine Learning",
    blurb:
      "Supervised models, neural nets, and computer vision. Trained, evaluated, and shipped.",
    skills: [
      {
        name: "Python",
        note: "Primary language across ML pipelines, RAG systems, and backend services.",
      },
      {
        name: "Machine Learning",
        note: "End-to-end modeling: preprocessing, training, evaluation, and serialization.",
      },
      {
        name: "Deep Learning",
        note: "Feed-forward ANNs and CNNs for classification and biometric authentication.",
      },
      {
        name: "TensorFlow / Keras",
        note: "Used for fake-profile classification and FaceKey's recognition stack.",
      },
      {
        name: "Computer Vision",
        note: "OpenCV and dlib for face recognition, liveness, and camera-assisted agents.",
      },
      {
        name: "Scikit-learn",
        note: "Feature pipelines, splitting, and classical evaluation alongside neural models.",
      },
      {
        name: "NumPy / Pandas",
        note: "Feature tables, preprocessing, and numerical work behind every ML project.",
      },
    ],
  },
  {
    id: "genai",
    label: "Generative AI",
    blurb: "Retrieval, agents, and constrained LLM reasoning. Not just prompts.",
    skills: [
      {
        name: "RAG Systems",
        note: "Document load, chunk, embed, retrieve, and generate. That is PolicyPal's core loop.",
      },
      {
        name: "LangChain",
        note: "Retrieval chains and intent routing for PolicyPal and the voice assistant.",
      },
      {
        name: "LangGraph",
        note: "Multi-agent orchestration for Catalyst's interview assessment flow.",
      },
      {
        name: "AI Agents",
        note: "Specialized assistants with fallback routing, skill graphs, and scoring engines.",
      },
      {
        name: "Prompt Engineering",
        note: "Grounded, policy-constrained generation and zero-shot intent classification.",
      },
      {
        name: "Groq",
        note: "Low-latency LLM backend for retrieval chains and multilingual intent detection.",
      },
      {
        name: "Gemini",
        note: "Multimodal traffic analysis, interview agents, and code-feedback loops.",
      },
    ],
  },
  {
    id: "dev",
    label: "Development",
    blurb: "Interfaces and services that make the models usable.",
    skills: [
      {
        name: "React",
        note: "Product UIs for Traffic Sentinel, CourseCraft, and this portfolio.",
      },
      {
        name: "TypeScript",
        note: "Typed frontend architecture for Traffic Sentinel's live monitoring HUD.",
      },
      {
        name: "HTML / CSS",
        note: "Layout, hierarchy, and interaction without leaning on a design system.",
      },
      {
        name: "Tailwind CSS",
        note: "Utility-first styling on Traffic Sentinel and production interfaces.",
      },
      {
        name: "Django",
        note: "ORM, validation, and the online-judge backend at AlgoUniversity.",
      },
      {
        name: "REST APIs",
        note: "Service boundaries between models, judges, and frontend clients.",
      },
      {
        name: "Streamlit",
        note: "Fast surfaces for PolicyPal, Catalyst, and Auto ML experiments.",
      },
    ],
  },
  {
    id: "tools",
    label: "Engineering / Tools",
    blurb: "The path from a working notebook to a running system.",
    skills: [
      {
        name: "Git / GitHub",
        note: "Version control and source for every project in this portfolio.",
      },
      {
        name: "Docker",
        note: "Sandboxed execution for untrusted code, plus reproducible eval environments.",
      },
      {
        name: "Linux CLI",
        note: "System-level benchmark tasks and production-like evaluation setups.",
      },
      {
        name: "AWS EC2",
        note: "Production host for the judge, with Nginx as the public edge.",
      },
      {
        name: "Nginx",
        note: "Reverse proxy, SSL termination, and static-file handling in production.",
      },
      {
        name: "Firebase",
        note: "Authentication and admin access for Traffic Sentinel.",
      },
      {
        name: "Vite",
        note: "Frontend tooling for React apps that need to stay fast.",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "policypal",
    number: "01",
    title: "PolicyPal",
    category: "AI / RAG",
    description:
      "An insurance-policy assistant that reads PDF, TXT, and Markdown, then answers questions from retrieved context instead of guessing from the model's prior.",
    outcome:
      "Grounded QA via FastEmbed retrieval and a Groq-backed chain, with prompts kept to plain-English, policy-only answers.",
    technologies: ["Python", "LangChain", "RAG", "FastEmbed", "Groq", "Streamlit"],
    github:
      "https://github.com/Purnima2004/PolicyPal-AI-Powered-Insurance-Assistant",
    live: "https://policypal-ai-powered-insurance-assistant.streamlit.app/",
    visual: "policypal",
    image: policyPalImage,
  },
  {
    id: "catalyst",
    number: "02",
    title: "Catalyst",
    category: "AI AGENTS",
    description:
      "A multi-agent technical interview platform that pulls skill gaps from resumes and runs scenario-based assessments with constrained LLM reasoning.",
    outcome:
      "A NetworkX graph of 50+ skills plus a hybrid scorer. LLM qualitative judgment sits next to Sentence Transformers cosine similarity, and the result is a 0 to 5 proficiency score.",
    technologies: [
      "Python",
      "LangGraph",
      "Gemini",
      "Streamlit",
      "NetworkX",
      "Sentence Transformers",
    ],
    github: "https://github.com/Purnima2004/Catalyst-project",
    live: "https://catalyst-project-snowy.vercel.app",
    visual: "catalyst",
    image: catalystImage,
  },
  {
    id: "voice",
    number: "03",
    title: "Multilingual Voice Assistant",
    category: "AI AGENTS",
    description:
      "English and Hindi voice interaction with real-time speech-to-text, Groq-backed intent detection, and specialized assistants for reading, walking, navigation, and knowledge.",
    outcome:
      "Fallback routing mixes LLM classification with keyword detection so commands still land when the model is unsure. OpenCV handles camera-based visual assistance.",
    technologies: [
      "Python",
      "LangChain",
      "Groq",
      "SpeechRecognition",
      "pyttsx3",
      "OpenCV",
    ],
    github: "https://github.com/Purnima2004/AI-Assistant",
    visual: "voice",
    image: "/projects/voice.png",
  },
  {
    id: "sentinel",
    number: "04",
    title: "Gemini Traffic Sentinel",
    category: "MULTIMODAL AI",
    description:
      "Real-time traffic monitoring that reads live camera feeds through Gemini, flags rule violations, and sends them into an incident review workflow.",
    outcome:
      "A React HUD with live video, camera switching, a violation panel, and a Firebase-authenticated admin dashboard, plus a demonstration mode for development.",
    technologies: [
      "React",
      "TypeScript",
      "Gemini API",
      "Firebase",
      "Tailwind CSS",
      "Vite",
    ],
    github: "https://github.com/Purnima2004/Traffic-Sentinel",
    visual: "sentinel",
    image: "/projects/sentinel.png",
  },
  {
    id: "fake",
    number: "05",
    title: "Fake Profile Detection",
    category: "MACHINE LEARNING",
    description:
      "A supervised ANN that classifies social-media profiles as real or fake from behavioral and profile-level features.",
    outcome:
      "Four ReLU hidden layers and a sigmoid output, trained with Adam and binary cross-entropy, reached about 99% test accuracy.",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
    github: "https://github.com/Purnima2004/Fake-Profile-Detection",
    visual: "fake",
    image: "/projects/fake.png",
  },
  {
    id: "facekey",
    number: "06",
    title: "FaceKey",
    category: "COMPUTER VISION",
    description:
      "Face recognition for biometric authentication, with blink-based liveness so a still photo is not enough.",
    outcome:
      "dlib's 68-point landmarks drive Eye Aspect Ratio liveness at a blink threshold of 5.7, with 90.91% validation accuracy.",
    technologies: [
      "Python",
      "TensorFlow",
      "CNN",
      "OpenCV",
      "dlib",
      "Scikit-learn",
    ],
    github: "https://github.com/Purnima2004/FaceKey",
    visual: "facekey",
    image: "/projects/facekey.png",
  },
  {
    id: "automl",
    number: "07",
    title: "Auto ML Solution",
    category: "MACHINE LEARNING",
    description:
      "An automated machine learning platform that takes you from data upload to a deployable model without rewriting algorithms by hand.",
    outcome:
      "Ten-plus algorithms, real-world data handling, and Joblib serialization. Model development time dropped by about 75%.",
    technologies: ["Python", "Joblib", "Pillow", "Seaborn", "Streamlit"],
    github: "https://github.com/Purnima2004/AutoML-Solution",
    live: "https://automl-pro.streamlit.app/",
    visual: "automl",
    image: autoMlImage,
  },
];

export const education: EducationItem[] = [
  {
    school: "Vellore Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering",
    dates: "2022 to 2026",
    metric: "CGPA 8.56 / 10",
  },
];

export const achievements: Achievement[] = [
  {
    title: "University Qualified Finalist",
    organization: "Smart India Hackathon",
    date: "2023",
    description:
      "Fraudulent social-media profile detection. Pre-finale selection from 500+ teams, built with a 4-member group.",
  },
  {
    title: "Rank 116 globally",
    organization: "Meta HackerCup, AI Track",
    description:
      "Placed 116th in Meta's official AI-focused coding competition.",
  },
  {
    title: "1500+ rating",
    organization: "Competitive Programming",
    description: "Overall rating of 1500+ across competitive coding platforms.",
  },
  {
    title: "Top Performer, 94%",
    organization: "Coding Ninjas",
    description: "Recognized as a Top Performer in Introduction to C++.",
  },
  {
    title: "AI Engineering Specialization, 88.02%",
    organization: "IBM, Coursera",
    description: "Completed IBM's AI Engineering specialization.",
  },
];
