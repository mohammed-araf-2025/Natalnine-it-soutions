import React from 'react';

interface TechItem {
  name: string;
  category: string;
  iconPath: string;
}

const TECH_LIST: TechItem[] = [
  {
    name: 'TypeScript',
    category: 'FRONTEND',
    iconPath: '/Typescript.png'
  },
  {
    name: 'Laravel',
    category: 'BACKEND',
    iconPath: '/laravel.png'
  },
  {
    name: 'Node.js',
    category: 'BACKEND',
    iconPath: '/node js.png'
  },
  {
    name: 'Java',
    category: 'BACKEND',
    iconPath: '/java.png'
  },
  {
    name: 'Solidity',
    category: 'BLOCKCHAIN',
    iconPath: '/solidity.png'
  },
  {
    name: 'React',
    category: 'FRONTEND',
    iconPath: '/tech/react.svg'
  },
  {
    name: 'Python',
    category: 'BACKEND',
    iconPath: '/tech/python.svg'
  },
];

export const TechMarquee: React.FC = () => {
  // Duplicate array for continuous infinite looping
  const marqueeItems = [...TECH_LIST, ...TECH_LIST];

  return (
    <div className="relative w-full overflow-hidden py-3">
      {/* Precision edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="animate-marquee flex items-center gap-4">
        {marqueeItems.map((tech, idx) => (
          <div
            key={`${tech.name}-${idx}`}
            className="flex items-center gap-3.5 px-5 py-3 rounded-[6px] bg-white border border-black/10 hover:border-black shadow-wild-sm hover:shadow-wild-hover transition-all duration-200 group shrink-0 min-w-[200px]"
          >
            {/* Logo image container */}
            <div className="w-10 h-10 flex items-center justify-center shrink-0 p-1 rounded-[4px] bg-[#fafafa] border border-black/[0.08] transition-transform group-hover:scale-105 duration-200">
              <img
                src={tech.iconPath}
                alt={`${tech.name} logo`}
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* Label and uppercase category */}
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-[#0a0a0a] tracking-tight group-hover:text-black transition-colors">
                {tech.name}
              </span>
              <span className="text-[9px] font-mono font-medium uppercase tracking-wider text-[#6b7385] mt-0.5">
                {tech.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
