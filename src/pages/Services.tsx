import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, ArrowUpRight, Layers } from 'lucide-react';
import { SERVICES_DATA, ServiceItem } from '../data/services';
import { IconRenderer } from '../components/IconRenderer';
import { TechnologySection } from '../components/TechnologySection';
import { SITE_CONFIG } from '../config';

export const Services: React.FC = () => {
  return (
    <div className="space-y-16 pb-12">
      {/* Services Hero Header */}
      <section className="relative pt-12 pb-16 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 text-[#7c1be2] text-[11px] font-mono uppercase tracking-wider font-semibold mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7c1be2]"></span>
          <span>Full-Cycle Engineering Capabilities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-[62px] font-bold text-[#0a0a0a] tracking-[-0.04em] leading-[1.0]"
        >
          Engineering Solutions For Tomorrow's Leaders
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[16px] sm:text-[18px] text-[#6b7385] max-w-2xl mx-auto leading-[1.5] tracking-tight"
        >
          Explore our five specialized core services designed to accelerate transformation, streamline complex operations, and guarantee high availability by {SITE_CONFIG.companyName}.
        </motion.p>
      </section>

      {/* Detailed Services Breakdown */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {SERVICES_DATA.map((service: ServiceItem, index: number) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={service.id}
              id={service.id}
              className="rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-12 transition-all duration-200 hover:border-[#7c1be2] shadow-wild-sm hover:shadow-wild-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center scroll-mt-28"
            >
              {/* Left Column: Details */}
              <div className={`lg:col-span-7 space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center p-2 shadow-xs text-[#7c1be2]">
                    <IconRenderer name={service.iconName} className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#7c1be2] font-semibold">
                      // Service 0{index + 1}
                    </span>
                    <h2 className="text-2xl sm:text-[32px] font-bold text-[#0a0a0a] tracking-tight">
                      {service.title}
                    </h2>
                  </div>
                </div>

                <p className="text-[#6b7385] text-[15px] sm:text-[16px] leading-[1.5]">
                  {service.fullDescription}
                </p>

                {/* Key Features */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-[10px] font-mono font-bold text-[#0a0a0a] uppercase tracking-wider">
                    Core Engineering Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-[13px] sm:text-[14px] text-[#0a0a0a]">
                        <Check className="w-4 h-4 text-[#7c1be2] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="pt-3">
                  <h4 className="text-[10px] font-mono font-bold text-[#0a0a0a] uppercase tracking-wider mb-2.5">
                    Tech Stack & Integrations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((t, i) => (
                      <span
                        key={i}
                        className="text-[11px] font-mono px-3 py-1 rounded-[3px] bg-[#fafafa] text-[#0a0a0a] border border-black/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button in Logo Purple */}
                <div className="pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] text-white shadow-sm transition-all"
                  >
                    <span>Request Proposal for {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Visual Feature Box */}
              <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="rounded-[6px] bg-[#0a0a0a] text-white border border-black/20 p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#7c1be2]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
                      <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    </div>
                    <span className="text-[#b3b9ca]">
                      natalnine-spec.json
                    </span>
                  </div>

                  <div className="font-mono text-[13px] text-slate-300 space-y-2 leading-relaxed">
                    <p className="text-[#a855f7]">// Architecture Blueprint</p>
                    <p>
                      <span className="text-[#b3b9ca]">"service"</span>: <span className="text-white">"{service.title}"</span>,
                    </p>
                    <p>
                      <span className="text-[#b3b9ca]">"deliveryPattern"</span>: <span className="text-white">"Agile Sprint Execution"</span>,
                    </p>
                    <p>
                      <span className="text-[#b3b9ca]">"availabilityTarget"</span>: <span className="text-white">"99.99% SLA"</span>,
                    </p>
                    <p>
                      <span className="text-[#b3b9ca]">"compliance"</span>: <span className="text-white">"SOC2 / GDPR Ready"</span>
                    </p>
                  </div>

                  <div className="p-4 rounded-[4px] bg-white/5 border border-white/10 space-y-2 font-mono">
                    <div className="flex items-center gap-2 text-[12px] font-semibold text-[#a855f7]">
                      <Layers className="w-4 h-4 text-[#a855f7]" />
                      <span>Turnkey Delivery Included</span>
                    </div>
                    <p className="text-[11px] text-[#b3b9ca] font-sans">
                      Every project includes clean documentation, automated test suites, and continuous code quality audits.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Technology Section Included */}
      <TechnologySection showFilter={true} />
    </div>
  );
};
