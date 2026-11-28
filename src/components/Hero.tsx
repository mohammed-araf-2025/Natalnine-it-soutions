import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Code2, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  ChevronRight 
} from 'lucide-react';
import { SITE_CONFIG } from '../config';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center pt-12 pb-20 overflow-hidden bg-white border-b border-black/[0.12]">
      {/* Precision pixel / swiss background lines */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 craft-grid-bg opacity-70" />
      
      {/* Generative ambient gradient accent subtle halo with logo purple */}
      <div className="absolute top-1/4 right-[5%] w-[420px] h-[420px] bg-gradient-to-bl from-[#7c1be2]/15 via-[#9333ea]/10 to-transparent rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl text-left">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 text-[#7c1be2] text-[11px] font-mono uppercase tracking-wider mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#7c1be2]"></span>
            <span className="font-semibold">Enterprise Cloud Engineering & AI Acceleration</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#7c1be2]" />
          </motion.div>

          {/* Craft-Wild Display Headline: High-contrast heavy typography, -0.04em letter-spacing */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.04em] text-[#0a0a0a] leading-[0.98]"
          >
            {SITE_CONFIG.tagline}
          </motion.h1>

          {/* Subheadline: Craft-wild high-contrast body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-[17px] sm:text-[19px] text-[#6b7385] max-w-2xl leading-[1.5] tracking-[-0.015em] font-normal"
          >
            {SITE_CONFIG.subheadline}
          </motion.p>

          {/* Buttons: Logo Purple (#7c1be2) + Secondary White Border */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3.5"
          >
            <Link
              to="/services"
              className="w-full sm:w-auto px-6 py-3 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] hover:border-[#6713be] shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-6 py-3 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold text-[#0a0a0a] bg-white hover:bg-[#fafafa] border border-black/20 hover:border-[#7c1be2] hover:text-[#7c1be2] transition-all flex items-center justify-center gap-2"
            >
              <span>Let's Work Together</span>
            </Link>
          </motion.div>

          {/* Supporting Meta Badges: Swiss Technical Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 pt-6 border-t border-black/10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-4 sm:gap-8 text-[12px] font-mono text-[#1e2544]"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7c1be2] shrink-0" />
              <span>Enterprise-Grade Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#7c1be2] shrink-0" />
              <span>High-Throughput Systems</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#7c1be2] shrink-0" />
              <span>AI-Driven Automation</span>
            </div>
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#7c1be2] shrink-0" />
              <span>Modern TypeScript & Solidity</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
