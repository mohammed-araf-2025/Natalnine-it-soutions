import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Compass, 
  ShieldCheck, 
  Code2, 
  ArrowUpRight,
  Workflow,
  Cpu,
  Layers
} from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { TechnologySection } from '../components/TechnologySection';

const WHY_CHOOSE_US = [
  {
    title: "Engineering Excellence",
    description: "We don't cut corners. From clean TypeScript definitions to microservice boundaries, we build software designed to stand the test of time.",
    icon: Code2
  },
  {
    title: "Agile & Transparent Delivery",
    description: "Weekly sprint demos, real-time collaboration repositories, and explicit deliverables keep you informed every step of the journey.",
    icon: Workflow
  },
  {
    title: "AI & Innovation First",
    description: "We infuse practical, cost-effective artificial intelligence directly into real operational workflows to produce tangible ROI.",
    icon: Cpu
  },
  {
    title: "Enterprise Security by Design",
    description: "Strict adherence to least-privilege architecture, automated vulnerability scanning, and bulletproof smart contract design.",
    icon: ShieldCheck
  }
];

const DEVELOPMENT_APPROACH = [
  {
    step: "01",
    phase: "Discovery & Blueprinting",
    description: "We deeply analyze business logic, user journeys, data pipelines, and architectural constraints to formulate an exhaustive technical roadmap."
  },
  {
    step: "02",
    phase: "Architecture & Rapid Prototyping",
    description: "Developing robust API specifications, database schemas, interactive UI component libraries, and modular backbones."
  },
  {
    step: "03",
    phase: "Iterative Sprint Execution",
    description: "Rigorous test-driven development (TDD), automated integration testing, and bi-weekly milestone deployments for client review."
  },
  {
    step: "04",
    phase: "Hardening & Cloud Deployment",
    description: "Comprehensive penetration testing, load testing, containerization with Docker, and CI/CD automation to production environments."
  },
  {
    step: "05",
    phase: "Continuous Evolution & Scale",
    description: "Ongoing telemetry monitoring, latency optimizations, security patch management, and proactive feature expansion."
  }
];

export const About: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* About Us Hero Header */}
      <section className="relative pt-12 pb-16 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 text-[#7c1be2] text-[11px] font-mono uppercase tracking-wider font-semibold mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7c1be2]"></span>
          <span>About {SITE_CONFIG.companyName}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-[62px] font-bold text-[#0a0a0a] tracking-[-0.04em] leading-[1.0]"
        >
          We Are Building Technology That Moves Businesses Forward.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[16px] sm:text-[18px] text-[#6b7385] max-w-2xl mx-auto leading-[1.5] tracking-tight"
        >
          {SITE_CONFIG.companyName} is an elite technology engineering firm dedicated to building high-impact software, intelligent AI systems, custom ERPs, and Web3 solutions.
        </motion.p>
      </section>

      {/* Section: Who We Are */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-wild-card">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#7c1be2] font-mono">
              // Company Overview
            </span>
            <h2 className="text-3xl sm:text-[48px] font-bold text-[#0a0a0a] tracking-tight leading-[1.1]">
              Who We Are
            </h2>
            <p className="text-[#6b7385] text-[15px] sm:text-[16px] leading-[1.6]">
              Founded on the belief that modern software should be inherently scalable, beautifully designed, and deeply strategic, {SITE_CONFIG.companyName} brings together world-class software architects, AI engineers, and systems designers.
            </p>
            <p className="text-[#6b7385] text-[14px] sm:text-[15px] leading-[1.6]">
              We specialize in full-lifecycle digital transformations—bridging the gap between ambitious visionary concepts and robust, production-grade cloud architectures. Whether engineering enterprise ERP suites, deploying conversational WhatsApp storefronts like Caartzee, or developing audited Solidity smart contracts, our work drives undeniable business value.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="p-6 rounded-[6px] bg-[#fafafa] border border-black/10 space-y-2">
              <div className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#7c1be2] mb-3 border border-black/15">
                <Code2 className="w-5 h-5" />
              </div>
              <h4 className="text-[16px] font-bold text-[#0a0a0a]">Full-Stack Agility</h4>
              <p className="text-[12px] text-[#6b7385]">Frontends, microservices, databases, and continuous integration pipelines.</p>
            </div>

            <div className="p-6 rounded-[6px] bg-[#fafafa] border border-black/10 space-y-2">
              <div className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#7c1be2] mb-3 border border-black/15">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-[16px] font-bold text-[#0a0a0a]">AI Native</h4>
              <p className="text-[12px] text-[#6b7385]">Cognitive agents, custom embeddings, and automated business workflows.</p>
            </div>

            <div className="p-6 rounded-[6px] bg-[#fafafa] border border-black/10 space-y-2">
              <div className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#7c1be2] mb-3 border border-black/15">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-[16px] font-bold text-[#0a0a0a]">Enterprise Standards</h4>
              <p className="text-[12px] text-[#6b7385]">SOC2-ready code architectures and robust vulnerability mitigation.</p>
            </div>

            <div className="p-6 rounded-[6px] bg-[#fafafa] border border-black/10 space-y-2">
              <div className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#7c1be2] mb-3 border border-black/15">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-[16px] font-bold text-[#0a0a0a]">SaaS Products</h4>
              <p className="text-[12px] text-[#6b7385]">Home to high-volume commercial software platforms like Caartzee.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Mission & Vision */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <div className="relative rounded-[6px] bg-white p-8 sm:p-12 border border-black/[0.12] shadow-wild-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center text-[#7c1be2] mb-6">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7c1be2] font-semibold">
                // Our Mission
              </span>
              <h3 className="text-2xl font-bold text-[#0a0a0a] mt-1 mb-4">
                Empowering Businesses Worldwide
              </h3>
              <blockquote className="text-[#1e2544] text-[16px] leading-[1.6] italic border-l-2 border-[#7c1be2] pl-4 py-1">
                "To empower businesses with innovative, reliable, and scalable technology solutions that simplify operations and accelerate growth."
              </blockquote>
            </div>
          </div>

          {/* Vision Card */}
          <div className="relative rounded-[6px] bg-white p-8 sm:p-12 border border-black/[0.12] shadow-wild-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center text-[#7c1be2] mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7c1be2] font-semibold">
                // Our Vision
              </span>
              <h3 className="text-2xl font-bold text-[#0a0a0a] mt-1 mb-4">
                Pioneering Intelligent Tomorrow
              </h3>
              <blockquote className="text-[#1e2544] text-[16px] leading-[1.6] italic border-l-2 border-[#7c1be2] pl-4 py-1">
                "To become a trusted technology partner for businesses worldwide by creating intelligent digital solutions for tomorrow."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Why Choose Us */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#7c1be2] bg-[#f3e8ff] px-3.5 py-1.5 rounded-[4px] border border-[#7c1be2]/25 inline-block mb-3">
            The {SITE_CONFIG.shortName} Difference
          </span>
          <h2 className="text-3xl sm:text-[48px] font-bold tracking-[-0.03em] text-[#0a0a0a] leading-[1.1]">
            Why Forward-Looking Enterprises Choose Us
          </h2>
          <p className="mt-4 text-[#6b7385] text-[16px] leading-[1.5] tracking-tight">
            We deliver the execution speed of a boutique digital lab coupled with the architectural stability expected by enterprise CTOs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-[6px] bg-white border border-black/[0.12] hover:border-[#7c1be2] shadow-wild-sm hover:shadow-wild-hover transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center text-[#7c1be2] mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[18px] font-bold text-[#0a0a0a] mb-2">{item.title}</h3>
                <p className="text-[13px] text-[#6b7385] leading-[1.5]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section: Our Development Approach */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-14 shadow-wild-sm">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#7c1be2] font-mono">
              // Execution Methodology
            </span>
            <h2 className="text-3xl sm:text-[48px] font-bold text-[#0a0a0a] tracking-tight leading-[1.1] mt-1">
              Our Development Approach
            </h2>
            <p className="mt-3 text-[#6b7385] text-[16px] leading-[1.5]">
              A transparent, disciplined five-stage lifecycle ensuring speed to market without sacrificing code quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {DEVELOPMENT_APPROACH.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-[4px] bg-[#fafafa] border border-black/10 flex flex-col justify-between shadow-xs">
                <div>
                  <span className="text-[28px] font-black text-[#7c1be2] font-mono block mb-3">
                    {step.step}
                  </span>
                  <h4 className="text-[16px] font-bold text-[#0a0a0a] mb-2">
                    {step.phase}
                  </h4>
                  <p className="text-[12px] text-[#6b7385] leading-[1.5]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Expertise */}
      <TechnologySection showFilter={false} />

      {/* Call to action bar */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <h3 className="text-2xl sm:text-[32px] font-bold text-[#0a0a0a] mb-4">
          Ready to Discuss Your Next Milestone?
        </h3>
        <p className="text-[#6b7385] text-sm mb-8">
          Our engineering leadership is available to assess your architectural challenges and outline an actionable strategy.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-[6px] font-mono text-xs uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] shadow-sm transition-all"
        >
          <span>Get in Touch With Our Team</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
