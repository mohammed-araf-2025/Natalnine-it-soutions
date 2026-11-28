export interface TechnologyCategory {
  category: "Frontend" | "Backend" | "Blockchain";
  items: TechnologyItem[];
}

export interface TechnologyItem {
  name: string;
  category: "Frontend" | "Backend" | "Blockchain";
  description: string;
  iconName: string;
  color: string;
}

export const TECHNOLOGIES_DATA: TechnologyItem[] = [
  // Frontend
  {
    name: "React",
    category: "Frontend",
    description: "Industry-standard component framework for modern, dynamic client interfaces.",
    iconName: "Atom",
    color: "#61DAFB"
  },
  {
    name: "TypeScript",
    category: "Frontend",
    description: "Statically typed JavaScript for robust, scalable, enterprise-grade architectures.",
    iconName: "Code2",
    color: "#3178C6"
  },
  // Backend
  {
    name: "Laravel",
    category: "Backend",
    description: "Elegant PHP web framework tailored for scalable backends and enterprise APIs.",
    iconName: "Flame",
    color: "#FF2D20"
  },
  {
    name: "Node.js",
    category: "Backend",
    description: "Event-driven, asynchronous JavaScript runtime built for high-concurrency microservices.",
    iconName: "Server",
    color: "#68A063"
  },
  {
    name: "Python",
    category: "Backend",
    description: "Powering modern AI models, machine learning pipelines, and rapid backend systems.",
    iconName: "Terminal",
    color: "#3776AB"
  },
  {
    name: "Java",
    category: "Backend",
    description: "High-performance enterprise standard for mission-critical banking and ERP systems.",
    iconName: "Coffee",
    color: "#ED8B00"
  },
  // Blockchain
  {
    name: "Solidity",
    category: "Blockchain",
    description: "Object-oriented, domain-specific language for executing Ethereum smart contracts.",
    iconName: "Diamond",
    color: "#6366F1"
  }
];

export const TECH_BY_CATEGORY = [
  {
    category: "Frontend",
    description: "State-of-the-art interface engineering delivering reactive, ultra-fast user experiences.",
    items: TECHNOLOGIES_DATA.filter(t => t.category === "Frontend")
  },
  {
    category: "Backend",
    description: "Resilient server architectures, distributed databases, microservices, and AI computing.",
    items: TECHNOLOGIES_DATA.filter(t => t.category === "Backend")
  },
  {
    category: "Blockchain",
    description: "Decentralized consensus protocols, auditable smart contracts, and Web3 infrastructure.",
    items: TECHNOLOGIES_DATA.filter(t => t.category === "Blockchain")
  }
];

