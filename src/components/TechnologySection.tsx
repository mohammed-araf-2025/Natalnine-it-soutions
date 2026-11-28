import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TECHNOLOGIES_DATA, TECH_BY_CATEGORY, TechnologyItem } from '../data/technologies';

interface TechnologySectionProps {
  showFilter?: boolean;
}

const TECH_META: Record<string, { iconPath: string }> = {
  'TypeScript': { iconPath: '/Typescript.png' },
  'Laravel': { iconPath: '/laravel.png' },
  'Node.js': { iconPath: '/node js.png' },
  'Java': { iconPath: '/java.png' },
  'Solidity': { iconPath: '/solidity.png' },
  'React': { iconPath: '/tech/react.svg' },
  'Python': { iconPath: '/tech/python.svg' },
};

export const TechnologySection: React.FC<TechnologySectionProps> = ({ showFilter = true }) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Frontend' | 'Backend' | 'Blockchain'>('All');

  const filteredTechs = activeTab === 'All' 
    ? TECHNOLOGIES_DATA 
    : TECHNOLOGIES_DATA.filter(t => t.category === activeTab);

  return (
    <section className="relative pt-16 pb-16 overflow-hidden bg-white border-t border-black/[0.12]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#0a0a0a] bg-[#fafafa] px-3.5 py-1.5 rounded-[4px] border border-black/15 inline-block mb-3 font-semibold">
            Core Technology Stack
          </span>
          <h2 className="text-3xl sm:text-[48px] font-bold tracking-[-0.03em] text-[#0a0a0a] leading-[1.1]">
            Engineered With Leading-Edge Technologies
          </h2>
          <p className="mt-4 text-[#6b7385] text-[16px] leading-[1.5] tracking-tight">
            We rely on battle-tested frameworks, modern languages, and enterprise-grade distributed systems to build resilient digital infrastructures.
          </p>
        </div>

        {/* Category Filters */}
        {showFilter && (
          <div className="flex justify-center items-center gap-2 mb-12 flex-wrap font-mono text-xs">
            {(['All', 'Frontend', 'Backend', 'Blockchain'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-[4px] uppercase tracking-wider transition-all duration-150 ${
                  activeTab === tab
                    ? 'bg-[#0a0a0a] text-white font-semibold shadow-sm'
                    : 'bg-[#fafafa] text-[#6b7385] hover:text-[#0a0a0a] hover:bg-white border border-black/10'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        {/* Technology Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {filteredTechs.map((tech: TechnologyItem, idx: number) => {
            const meta = TECH_META[tech.name] || {
              iconPath: '/tech/react.svg'
            };

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group relative rounded-[6px] bg-white p-6 border border-black/[0.12] hover:border-black shadow-wild-sm hover:shadow-wild-hover transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-[4px] bg-[#fafafa] border border-black/10 p-2 flex items-center justify-center transition-transform group-hover:scale-105 duration-200">
                    <img
                      src={meta.iconPath}
                      alt={`${tech.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#6b7385] font-semibold px-2 py-0.5 rounded-[4px] bg-[#fafafa] border border-black/10">
                    {tech.category}
                  </span>
                </div>

                <h3 className="text-[17px] font-bold text-[#0a0a0a] mb-2 group-hover:text-black transition-colors">
                  {tech.name}
                </h3>
                <p className="text-[13px] text-[#6b7385] leading-[1.5]">
                  {tech.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Structured Category Overview */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-black/[0.08]">
          {TECH_BY_CATEGORY.map((cat, i) => (
            <div key={i} className="p-6 rounded-[6px] bg-[#fafafa] border border-black/10 shadow-wild-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#0a0a0a] font-bold">
                // Tier 0{i + 1}
              </span>
              <h4 className="text-[18px] font-bold text-[#0a0a0a] mt-1 mb-2">
                {cat.category} Layer
              </h4>
              <p className="text-[13px] text-[#6b7385] leading-[1.5] mb-4">
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map(item => (
                  <span key={item.name} className="text-[11px] font-mono px-2 py-0.5 rounded-[3px] bg-white text-[#0a0a0a] border border-black/10">
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
