import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-12">
      {/* Header */}
      <section className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#fafafa] border border-black/15 text-[#0a0a0a] text-[11px] font-mono uppercase tracking-wider font-semibold"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Legal & Transparency</span>
        </motion.div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#0a0a0a] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#6b7385]">
          Last Updated: November 2026 • Effective Date: January 2026
        </p>
      </section>

      {/* Main Content Box */}
      <div className="rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-12 shadow-wild-card space-y-8 text-[#1e2544] leading-[1.6]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#0a0a0a]" /> 1. Commitment to Privacy
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            At <strong>{SITE_CONFIG.companyName}</strong>, we consider data protection, confidentiality, and user trust as foundational principles of our software engineering services. This Privacy Policy details how we collect, handle, protect, and process data across our enterprise platforms, applications, and web services.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <Eye className="w-5 h-5 text-[#0a0a0a]" /> 2. Information We Collect
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            We only collect information directly provided by you during client consultations, technical inquiries, product demos, or partnership proposals:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-[14.5px] text-[#6b7385]">
            <li><strong>Contact Identifiers:</strong> Name, professional email address, phone number, and organization name.</li>
            <li><strong>Project Briefings:</strong> Technical requirements, project goals, system architecture constraints, and estimated budgets.</li>
            <li><strong>Technical Telemetry:</strong> Anonymized usage data, browser details, and performance telemetry to guarantee uptime and security.</li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0a0a0a]" /> 3. How We Use Information
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            The information collected is strictly utilized to:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              "Formulate detailed architectural proposals & estimates",
              "Deliver customized software and cloud development services",
              "Execute technical consultations under strict NDA protocols",
              "Ensure zero unauthorized access to proprietary systems"
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 p-3 rounded-[4px] bg-[#fafafa] border border-black/10 text-[13.5px] text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">4. Non-Disclosure & Third-Party Sharing</h2>
          <p className="text-[15px] text-[#6b7385]">
            We <strong>never sell, lease, or monetize</strong> your personal or enterprise data. Information is only accessed by vetted engineers and project coordinators bound by non-disclosure agreements (NDAs).
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">5. Data Retention & Security Controls</h2>
          <p className="text-[15px] text-[#6b7385]">
            All stored communications are encrypted both in transit (TLS 1.3) and at rest (AES-256). Enterprise data retention policies follow international SOC2 compliance standards.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">6. Contact Privacy Team</h2>
          <p className="text-[15px] text-[#6b7385]">
            For privacy inquiries, audit requests, or data removal, please reach our compliance officer directly at:
          </p>
          <p className="text-[14.5px] font-mono font-semibold text-[#0a0a0a]">
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="underline">{SITE_CONFIG.contactEmail}</a>
          </p>
        </section>
      </div>
    </div>
  );
};
