import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Server, Award, FileCode } from 'lucide-react';
import { SITE_CONFIG } from '../config';

const STANDARDS_LIST = [
  {
    title: "SOC 2 Type II Readiness",
    description: "Our software development life cycle (SDLC) is designed around strict security, availability, processing integrity, confidentiality, and privacy criteria.",
    icon: Award
  },
  {
    title: "End-to-End Cryptography",
    description: "Industry-standard cryptographic protocols including TLS 1.3 in transit, AES-256 for at-rest storage, and ed25519 asymmetric key signing.",
    icon: Lock
  },
  {
    title: "Zero-Trust Architecture",
    description: "Every user session, API endpoint, microservice call, and internal cloud function operates under least-privilege identity validation.",
    icon: Server
  },
  {
    title: "Smart Contract Audits",
    description: "Formal mathematical verification, automated static analysis with Slither and Mythril, and manual peer review for blockchain deployments.",
    icon: FileCode
  }
];

export const SecurityStandards: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-12">
      {/* Header */}
      <section className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#fafafa] border border-black/15 text-[#0a0a0a] text-[11px] font-mono uppercase tracking-wider font-semibold"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Enterprise Rigor</span>
        </motion.div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#0a0a0a] tracking-tight">
          Security Standards & Compliance
        </h1>
        <p className="text-xs font-mono text-[#6b7385]">
          How {SITE_CONFIG.companyName} safeguards enterprise intellectual property, data pipelines, and infrastructure.
        </p>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STANDARDS_LIST.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-[6px] bg-white border border-black/[0.12] shadow-wild-sm space-y-3"
            >
              <div className="w-10 h-10 rounded-[4px] bg-[#fafafa] border border-black/15 flex items-center justify-center text-[#0a0a0a]">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0a0a0a]">
                {item.title}
              </h3>
              <p className="text-[14px] text-[#6b7385] leading-[1.6]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Deep-dive Content Box */}
      <div className="rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-12 shadow-wild-card space-y-8 text-[#1e2544] leading-[1.6]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0a0a0a]">
            Continuous Vulnerability Assessment
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            Every repository and deployment pipeline under {SITE_CONFIG.companyName} management integrates automated static application security testing (SAST), software composition analysis (SCA) for dependencies, and dynamic cloud security posture audits.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">
            Data Residency & Cloud Compliance
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            We deploy customer platforms exclusively to SOC 1/2/3, ISO 27001, and HIPAA-compliant data centers (e.g. AWS, Microsoft Azure, Google Cloud). Multi-region disaster recovery and point-in-time database replication ensure 99.99% uptime availability.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">
            Reporting a Security Incident or Disclosure
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            We welcome vulnerability disclosures from security researchers. Please encrypt your report and submit it directly to our security engineering team at:
          </p>
          <p className="text-[14.5px] font-mono font-semibold text-[#0a0a0a]">
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="underline">{SITE_CONFIG.contactEmail}</a>
          </p>
        </section>
      </div>
    </div>
  );
};
