export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  features: string[];
  technologies: string[];
  gradient: string;
  borderGlow: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    shortDescription: "Build powerful, responsive, secure, and scalable web applications tailored to business requirements.",
    fullDescription: "From enterprise portals and mission-critical cloud apps to customer-facing platforms, we design and engineer cutting-edge web systems. Utilizing modern full-stack architectures, we ensure lightning-fast speeds, rock-solid security, and future-proof codebases.",
    iconName: "Globe",
    features: [
      "Custom Frontend & Backend Architecture",
      "Progressive Web Apps (PWA) & Responsive Design",
      "API-First Architecture & Microservices",
      "Enterprise Security & Performance Optimization",
      "Continuous Integration & Cloud Deployment (CI/CD)"
    ],
    technologies: ["React", "TypeScript", "Next.js", "Node.js", "Laravel", "Tailwind CSS"],
    gradient: "from-blue-600 to-cyan-500",
    borderGlow: "group-hover:border-blue-500/50"
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription: "Develop modern Android and iOS applications with intuitive interfaces and seamless performance.",
    fullDescription: "We engineer high-performance native and cross-platform mobile apps that deliver world-class user experiences. Built with precision, security, and offline resilience, our mobile solutions keep your brand connected to users anywhere, anytime.",
    iconName: "Smartphone",
    features: [
      "Native iOS & Android Engineering",
      "Cross-Platform Apps with React Native & Flutter",
      "Real-time Push Notifications & Offline Sync",
      "Secure Biometric Auth & Mobile Payment Gateways",
      "End-to-End App Store & Play Store Deployment"
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "TypeScript"],
    gradient: "from-violet-600 to-purple-500",
    borderGlow: "group-hover:border-violet-500/50"
  },
  {
    id: "ai-agent-development",
    title: "AI Agent Development",
    shortDescription: "Create intelligent AI agents, business automation systems, AI-powered assistants, and custom AI workflows.",
    fullDescription: "Empower your enterprise with autonomous cognitive agents and custom LLM workflows. We turn routine operations into hands-free automation, deploy intelligent conversational assistants, and construct proprietary AI intelligence tailored to your operational data.",
    iconName: "Bot",
    features: [
      "Autonomous Multi-Agent Orchestration",
      "RAG (Retrieval-Augmented Generation) & Knowledge Graphs",
      "Predictive Analytics & Intelligent Decision Systems",
      "Context-Aware Conversational Virtual Assistants",
      "Integration with Enterprise CRMs, ERPs & APIs"
    ],
    technologies: ["Python", "OpenAI / Claude / Gemini APIs", "LangChain", "Vector DBs", "FastAPI"],
    gradient: "from-emerald-500 to-teal-400",
    borderGlow: "group-hover:border-emerald-500/50"
  },
  {
    id: "blockchain-development",
    title: "Blockchain Development",
    shortDescription: "Develop decentralized applications, smart contracts, blockchain integrations, and Web3 solutions using Solidity.",
    fullDescription: "Harness the power of cryptographic security, trustless verification, and decentralization. We architect bulletproof smart contracts, DeFi platforms, tokenized systems, and enterprise Web3 integrations engineered for high throughput and zero vulnerabilities.",
    iconName: "Blocks",
    features: [
      "Secure Smart Contract Development & Comprehensive Auditing",
      "Decentralized Applications (dApps) & Web3 UX",
      "DeFi Protocols, Staking & Liquidity Systems",
      "Cross-chain Asset Bridges & Custom Tokenomics",
      "Enterprise Private & Hybrid Blockchain Architectures"
    ],
    technologies: ["Solidity", "Ethereum", "Polygon", "Hardhat", "Web3.js / Ethers.js"],
    gradient: "from-amber-500 to-orange-500",
    borderGlow: "group-hover:border-amber-500/50"
  },
  {
    id: "custom-erp-software",
    title: "Custom ERP Software Development",
    shortDescription: "Build customized enterprise resource planning solutions for inventory, finance, HR, sales, operations, and business management.",
    fullDescription: "Replace fragmented legacy systems with a unified, custom-tailored enterprise backbone. We build scalable ERP solutions that streamline multi-departmental workflows, consolidate complex finances, automate supply chains, and deliver real-time executive analytics.",
    iconName: "Cpu",
    features: [
      "Integrated Finance, Billing & Multi-Currency Accounting",
      "Real-time Inventory & Supply Chain Tracking",
      "HRMS, Payroll & Employee Lifecycle Workflows",
      "Custom Executive KPI Dashboards & BI Analytics",
      "Role-Based Access Control (RBAC) & Audit Trails"
    ],
    technologies: ["Laravel", "Node.js", "Java", "PostgreSQL", "React", "Docker"],
    gradient: "from-indigo-600 to-blue-500",
    borderGlow: "group-hover:border-indigo-500/50"
  }
];

