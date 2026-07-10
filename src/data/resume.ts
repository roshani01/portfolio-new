export interface Profile {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  portfolio: string;
  summary: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface Project {
  title: string;
  duration: string;
  technologies: string[];
  highlights: string[];
  category: 'ai' | 'fullstack' | 'web';
  detailedDescription?: string;
  architectureDiagram?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  duration: string;
  location: string;
}

export interface ResumeData {
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  chatbotQnas: { question: string; answer: string; keywords: string[] }[];
}

export const resumeData: ResumeData = {
  profile: {
    name: "Roshani Mahajan",
    title: "Full Stack AI Developer",
    location: "Hyderabad, India",
    phone: "+91 6261976131",
    email: "roshanim075@gmail.com",
    github: "https://github.com/roshani01",
    linkedin: "https://www.linkedin.com/in/roshani-mahajan-97b51323b/",
    portfolio: "https://roshani-mahajan.dev",
    summary: "Full Stack AI Developer with 1+ years of experience building scalable SaaS applications, HRMS platforms, and AI-powered solutions using Next.js, TypeScript, Node.js, PostgreSQL, LangChain, LangGraph, and OpenAI GPT-4. Experienced in developing end-to-end enterprise applications, intelligent automation, and production-ready AI solutions with clean, scalable architecture."
  },
  experiences: [
    {
      role: "Full Stack AI Developer",
      company: "Hawk Sense Business Solutions Pvt. Ltd.",
      location: "Hyderabad",
      duration: "May 2026 – Present",
      highlights: [
        "Developing a scalable HRMS covering recruitment, onboarding, employee management, attendance, leave, and performance management.",
        "Building an AI-powered Multi-Platform Job Posting Agent using LangChain, LangGraph, and OpenAI GPT-4 to automate job publishing across LinkedIn, Naukri, Indeed, Google Business Profile, and the company career portal.",
        "Designing scalable full-stack applications using Next.js, TypeScript, Node.js, PostgreSQL, Tailwind CSS, and REST APIs, following modular architecture and best practices.",
        "Building a centralized recruitment dashboard with candidate tracking, hiring analytics, and AI-powered automation while collaborating with cross-functional teams on production-ready enterprise solutions."
      ]
    },
    {
      role: "Product Developer",
      company: "KDigital Technologies Pvt Ltd",
      location: "Hyderabad",
      duration: "April 2025 – April 2026",
      highlights: [
        "Delivered and maintained 2 core products — an Enterprise Platform (LMS + CRM + RMS) and an E-commerce platform, owning the full lifecycle from development to deployment.",
        "Built scalable full-stack applications using Next.js, TypeScript, Node.js, and PostgreSQL with modular architectures, role-based workflows, and third-party integrations including Razorpay and BigShip.",
        "Architected 3 LLM agents — AI Resume Builder, AI Coach, and Sales Agent — within the Enterprise Platform using LangGraph, LangChain, and OpenAI GPT-4 with LangSmith for LLMOps and Auth0 for secure RBAC.",
        "Collaborated with stakeholders to translate business requirements into production-ready features while optimizing performance and ensuring reliable system operations."
      ]
    },
    {
      role: "Java Full Stack Developer Intern",
      company: "Digital Edify Technologies Pvt Ltd",
      location: "Hyderabad",
      duration: "Oct 2024 – March 2025",
      highlights: [
        "Built and maintained a scalable HRMS managing complete employee lifecycle — onboarding, attendance, leave, and offboarding — using Next.js, TypeScript, and PostgreSQL.",
        "Developed end-to-end features implementing React Query for server state and Redux Toolkit for global state management with clean, modular architecture."
      ]
    }
  ],
  projects: [
    {
      title: "Human Resources Management System",
      duration: "May 2026 – Present",
      category: "fullstack",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "LangGraph", "LangChain", "LangSmith", "OpenAI GPT-4", "FastAPI", "RAG", "MCP", "Auth0", "TypeScript", "Tailwind CSS"],
      highlights: [
        "Building an enterprise HRMS covering the full employee lifecycle (recruitment, onboarding, attendance, leave, performance, offboarding) with an AI-powered Multi-Platform Recruitment Agent automating job posting across 5 portals using GPT-4, LangGraph, and RAG.",
        "Implemented RAG pipelines with pgvector embeddings and vector search for intelligent JD generation; integrated LangSmith for LLM tracing and monitoring across all agentic workflows in production."
      ],
      detailedDescription: "This state-of-the-art HRMS platform combines standard enterprise HR operations with advanced AI agent automation. It replaces manual candidate-to-job postings with an autonomous recruitment agent that drafts, validates, and deploys job listings. The system also includes semantic resume parsing using vector embedding similarity search, matching potential hires with active company needs instantly.",
      architectureDiagram: "MOCK_HRMS_DIAGRAM"
    },
    {
      title: "Multi-Platform Job Posting Agent",
      duration: "May 2026 – Present",
      category: "ai",
      technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI API GPT-4", "PostgreSQL", "pgvector", "RAG"],
      highlights: [
        "Architected an autonomous agent using LangGraph to automatically syndicate and publish jobs across LinkedIn, Naukri, Indeed, Google Business Profile, and Career Portal.",
        "Implemented RAG pipelines with pgvector embeddings and vector search for intelligent JD generation; integrated LangSmith for tracing and debugging agentic loops."
      ],
      detailedDescription: "A recruiter publishing agent that automates recruitment operations. The agent intakes a basic role prompt, leverages a RAG-infused JD generator to compose keyword-optimized listings, and schedules them across 5 external recruitment networks via API endpoints, with self-healing retry cycles.",
      architectureDiagram: "MOCK_HRMS_DIAGRAM"
    },
    {
      title: "AI Resume Builder",
      duration: "Oct 2025 – April 2026",
      category: "ai",
      technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI API GPT-4", "PostgreSQL", "pgvector", "RAG"],
      highlights: [
        "Built an autonomous resume refactoring agent using LangGraph and Python to dynamically tailor customer resumes to target job descriptions.",
        "Used a pgvector database to search and inject relevant high-impact verbs, professional summary frameworks, and industry keywords."
      ],
      detailedDescription: "An agentic resume tailoring tool that refactors standard resumes to match specific target descriptions. Implemented with LangGraph to coordinate different nodes: Resume Parsing, Keyword Gap Identification, RAG-guided Synonym suggestions, and Formatting.",
      architectureDiagram: "MOCK_ENTERPRISE_DIAGRAM"
    },
    {
      title: "AI Sales Agent",
      duration: "Oct 2025 – April 2026",
      category: "ai",
      technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI API GPT-4", "PostgreSQL", "pgvector", "RAG"],
      highlights: [
        "Developed a multi-agent sales assistant that parses client lead documentation and crafts personalized sales proposals.",
        "Integrated pgvector semantic search to retrieve historical winning pitches and client success case-studies for context injection."
      ],
      detailedDescription: "An autonomous agent that scans incoming client inquiries, references a knowledge base of previous proposals and company capabilities, and outputs client-ready sales proposals containing customized product configurations and pricing strategies.",
      architectureDiagram: "MOCK_ENTERPRISE_DIAGRAM"
    },
    {
      title: "AI Training Coach",
      duration: "Oct 2025 – April 2026",
      category: "ai",
      technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI API GPT-4", "PostgreSQL", "pgvector", "RAG"],
      highlights: [
        "Engineered an interactive conversational coach using LangGraph state-charts to perform adaptive technical training roleplays.",
        "Employed RAG pipelines to match user answers against professional training rubrics stored in PostgreSQL, rendering immediate scores."
      ],
      detailedDescription: "A coaching agent designed to train employees by simulating mock interactive training scenarios. The conversational agent uses LangGraph conditional paths to branch its questions based on the accuracy and depth of candidate feedback.",
      architectureDiagram: "MOCK_ENTERPRISE_DIAGRAM"
    },
    {
      title: "Enterprise Platform (LMS + CRM + RMS)",
      duration: "Oct 2025 – April 2026",
      category: "fullstack",
      technologies: ["Next.js", "Node.js", "FastAPI", "PostgreSQL", "LangGraph", "LangChain", "LangSmith", "OpenAI GPT-4", "Auth0", "TypeScript", "Tailwind CSS"],
      highlights: [
        "Architected and shipped a production-grade unified agentic platform replacing 3 siloed tools, enabling learning, sales, and resource teams to operate from a single system.",
        "Engineered 3 LLM agents (AI Resume Builder, AI Coach, Sales Agent) with Auth0 RBAC and end-to-end LLMOps via LangSmith."
      ],
      detailedDescription: "A massive unified dashboard consolidating Learning Management (LMS), Customer Relationship Management (CRM), and Resource Management (RMS). Serves as the core hosting platform for the Resume, Coach, and Sales agents, incorporating role-based access control.",
      architectureDiagram: "MOCK_ENTERPRISE_DIAGRAM"
    },
    {
      title: "E-commerce Platform",
      duration: "May 2025 – Sep 2025",
      category: "fullstack",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma"],
      highlights: [
        "Built and shipped a full-stack e-commerce platform with product listing, cart, checkout, and order management; integrated Razorpay (payments) and BigShip (shipping) for automated order fulfillment."
      ],
      detailedDescription: "A high-performance consumer e-commerce experience with sub-second page loads. Implemented using Prisma ORM with PostgreSQL. It includes automated webhooks that capture successful checkout via Razorpay, trigger shipping labels automatically via BigShip API, and update local inventories in real time.",
      architectureDiagram: "MOCK_ECOMMERCE_DIAGRAM"
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript"]
    },
    {
      category: "Frontend",
      items: ["Next.js", "React.js", "HTML5", "Tailwind CSS", "Redux Toolkit", "React Query"]
    },
    {
      category: "Backend",
      items: ["Node.js", "FastAPI", "REST APIs", "Microservices", "JWT Authentication", "Auth0"]
    },
    {
      category: "Database",
      items: ["PostgreSQL", "MySQL", "Supabase", "pgvector"]
    },
    {
      category: "Cloud & DevOps",
      items: ["Git", "GitHub", "GitHub Actions", "AWS EC2", "Vercel", "CI/CD Pipeline"]
    },
    {
      category: "AI / LLM",
      items: ["OpenAI GPT-4", "LangChain", "LangGraph", "LangSmith", "RAG", "Agentic AI", "MCP", "Prompt Engineering", "LLMOps", "Embeddings", "Vector Search", "PDF Parsing"]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology",
      field: "Electronics and Communication Engineering",
      school: "RGPV University",
      duration: "July 2020 – June 2024",
      location: "Bhopal, Madhya Pradesh"
    }
  ],
  chatbotQnas: [
    {
      question: "What is Roshani's core expertise?",
      answer: "Roshani is a Full Stack AI Developer. Her core expertise lies in building scalable web apps with Next.js & TypeScript, and architecting agentic AI systems using LangGraph, LangChain, pgvector, and LLMs like GPT-4.",
      keywords: ["expertise", "what do you do", "skills", "core", "focus", "profile", "specialty"]
    },
    {
      question: "Tell me about her experience with AI Agents and LLMs.",
      answer: "Roshani has built several multi-agent systems, including an AI Job Posting Agent at Hawk Sense (using LangGraph/LangChain/GPT-4 to auto-publish across 5 portals) and 3 LLM Agents (AI Resume Builder, AI Coach, and Sales Agent) at KDigital. She integrates LangSmith for LLMOps, RAG with pgvector, and Model Context Protocol (MCP).",
      keywords: ["agent", "agents", "llm", "langchain", "langgraph", "gpt", "openai", "mcp", "rag"]
    },
    {
      question: "Where is Roshani currently working?",
      answer: "Roshani is currently working as a Full Stack AI Developer at Hawk Sense Business Solutions Pvt. Ltd. in Hyderabad, starting from May 2026. She develops scalable HRMS platforms and AI agents.",
      keywords: ["current job", "working", "where are you", "company", "hawk sense", "now"]
    },
    {
      question: "What did she do at KDigital Technologies?",
      answer: "At KDigital Technologies (April 2025 - April 2026), Roshani was a Product Developer. She delivered 4+ client-facing products (LMS, CRM, RMS, E-commerce) using Next.js and Postgres, and architected 3 LLM agents (Resume Builder, AI Coach, Sales Agent) utilizing LangChain and LangGraph.",
      keywords: ["kdigital", "product developer", "previous job", "past experience"]
    },
    {
      question: "What is her educational background?",
      answer: "Roshani holds a Bachelor of Technology (B.Tech) in Electronics and Communication Engineering from RGPV University, Bhopal (graduated in June 2024).",
      keywords: ["education", "college", "degree", "university", "btech", "qualification", "bhopal"]
    },
    {
      question: "How can I contact Roshani?",
      answer: "You can reach Roshani Mahajan via email at roshanim075@gmail.com, or phone at +91 6261976131. You can also send a message using the contact form below!",
      keywords: ["contact", "email", "phone", "reach", "hire", "call", "message"]
    }
  ]
};
