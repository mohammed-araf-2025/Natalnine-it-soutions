import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { ServiceItem } from '../data/services';
import { IconRenderer } from './IconRenderer';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <div
      className="group relative rounded-[6px] bg-white p-7 border border-black/[0.12] hover:border-[#7c1be2] shadow-wild-sm hover:shadow-wild-hover transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        {/* Technical Icon & Index Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-[6px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center text-[#7c1be2] group-hover:bg-[#7c1be2] group-hover:text-white transition-colors duration-200">
            <IconRenderer name={service.iconName} className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#7c1be2] font-bold px-2 py-0.5 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/20">
            // 0{index + 1}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[20px] font-bold text-[#0a0a0a] mb-2.5 tracking-[-0.02em] group-hover:text-[#7c1be2] transition-colors leading-[1.2]">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-[14px] text-[#6b7385] leading-[1.5] mb-5 tracking-[-0.01em]">
          {service.shortDescription}
        </p>

        {/* Key bullets */}
        <div className="space-y-2 mb-6 border-t border-black/[0.08] pt-4">
          {service.features.slice(0, 3).map((feat, i) => (
            <div key={i} className="flex items-center gap-2 text-[12.5px] text-[#1e2544]">
              <Check className="w-3.5 h-3.5 text-[#7c1be2] shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Button link */}
      <Link
        to={`/services#${service.id}`}
        className="inline-flex items-center gap-1.5 text-[13px] font-mono uppercase tracking-wider font-semibold text-[#7c1be2] hover:text-[#6713be] group-hover:translate-x-0.5 transition-all"
      >
        <span>Explore capabilities</span>
        <ArrowUpRight className="w-4 h-4" />
      </Link>
    </div>
  );
};
