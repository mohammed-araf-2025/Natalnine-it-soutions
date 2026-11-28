import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, Scale, Cpu, Globe, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config';

export const TermsOfService: React.FC = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-12">
      {/* Header */}
      <section className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#fafafa] border border-black/15 text-[#0a0a0a] text-[11px] font-mono uppercase tracking-wider font-semibold"
        >
          <Scale className="w-3.5 h-3.5" />
          <span>Agreement & Governance</span>
        </motion.div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#0a0a0a] tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs font-mono text-[#6b7385]">
          Last Updated: November 2026 • Natalnine Engineering Services Agreement
        </p>
      </section>

      {/* Main Content Box */}
      <div className="rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-12 shadow-wild-card space-y-8 text-[#1e2544] leading-[1.6]">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#0a0a0a]" /> 1. Acceptance of Terms
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            By accessing the website, engaging in consultations, or commissioning software architecture and development services from <strong>{SITE_CONFIG.companyName}</strong>, you agree to comply with and be bound by these Terms of Service.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#0a0a0a]" /> 2. Scope of Services
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            {SITE_CONFIG.companyName} provides high-end software development, enterprise AI implementations, cloud infrastructures, custom ERP solutions, and smart contract engineering. Individual project deliverables, milestone dates, acceptance criteria, and fee structures are governed by custom Statements of Work (SOWs) executed between parties.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">3. Intellectual Property Rights</h2>
          <p className="text-[15px] text-[#6b7385]">
            Upon full settlement of agreed contract invoices, all bespoke source code, database architectures, system documentation, and custom designs created specifically for the client become the exclusive intellectual property of the client, unless explicitly agreed otherwise.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#0a0a0a]" /> 4. Client Responsibilities
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            Clients agree to provide accurate business logic requirements, necessary access credentials for designated staging/cloud environments, and prompt milestone feedback to maintain project sprint velocity.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a] flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#0a0a0a]" /> 5. Limitation of Liability
          </h2>
          <p className="text-[15px] text-[#6b7385]">
            To the maximum extent permitted by applicable law, {SITE_CONFIG.companyName} shall not be liable for indirect, incidental, special, consequential, or punitive damages resulting from third-party cloud outages, force majeure events, or unapproved client code modifications.
          </p>
        </section>

        <section className="space-y-3 border-t border-black/[0.08] pt-6">
          <h2 className="text-xl font-bold text-[#0a0a0a]">6. Governing Law & Dispute Resolution</h2>
          <p className="text-[15px] text-[#6b7385]">
            These Terms are governed by and construed in accordance with applicable regional and international business laws, with disputes settled primarily through confidential arbitration.
          </p>
        </section>
      </div>
    </div>
  );
};
