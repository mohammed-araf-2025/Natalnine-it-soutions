import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  Lightbulb, 
  TrendingUp, 
  ShieldCheck, 
  Rocket
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES_DATA } from '../data/services';
import { PRODUCTS_DATA } from '../data/products';
import { TechMarquee } from '../components/TechMarquee';
import { SITE_CONFIG } from '../config';

const COMPANY_HIGHLIGHTS = [
  {
    title: "Innovative Technology",
    description: "Architecting bespoke digital products powered by modern cloud patterns, generative AI, and decentralized protocols.",
    icon: Lightbulb
  },
  {
    title: "Scalable Solutions",
    description: "Engineered to effortlessly scale from initial deployment to millions of simultaneous enterprise user transactions.",
    icon: TrendingUp
  },
  {
    title: "Business-Focused Development",
    description: "Every line of code and user workflow is designed with measurable commercial outcomes and ROI in mind.",
    icon: ShieldCheck
  },
  {
    title: "Future-Ready Products",
    description: "Modular, extensible architectures built to seamlessly adapt to future technological breakthroughs and market demands.",
    icon: Rocket
  }
];

export const Home: React.FC = () => {
  const featuredProduct = PRODUCTS_DATA[0];

  return (
    <div className="space-y-24">
      {/* 1. Hero Section: Craft-Wild Marquee Hero Macrostructure */}
      <Hero />

      {/* 2. Company Highlights (Swiss Grid: max 1440px / 6px radii / High Contrast) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#7c1be2] bg-[#f3e8ff] px-3.5 py-1.5 rounded-[4px] border border-[#7c1be2]/25 inline-block mb-3">
            Our Architectural Edge
          </span>
          <h2 className="text-3xl sm:text-[48px] font-bold tracking-[-0.03em] text-[#0a0a0a] leading-[1.1]">
            Built on Principles of Engineering Rigor
          </h2>
          <p className="mt-4 text-[#6b7385] text-[16px] leading-[1.5] tracking-tight">
            We partner with forward-thinking enterprises, fast-moving startups, and institutional leaders to build dependable, world-class digital platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group p-6 rounded-[6px] bg-white border border-black/[0.12] hover:border-[#7c1be2] shadow-wild-sm hover:shadow-wild-hover transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center mb-5 group-hover:bg-[#7c1be2] text-[#7c1be2] group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#0a0a0a] mb-2 group-hover:text-[#7c1be2] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#6b7385] leading-[1.5] tracking-[-0.01em]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Technology Stack (Marquee Track) */}
      <section className="py-10 bg-white border-y border-black/[0.12] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#7c1be2] font-semibold">
                Technology Foundations
              </p>
              <h3 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#0a0a0a] leading-[1.2] mt-1">
                Modern Tools, Maximum Reliability
              </h3>
            </div>
            <Link
              to="/services"
              className="text-[13px] font-mono uppercase tracking-wider font-semibold text-[#7c1be2] hover:text-[#6713be] hover:underline flex items-center gap-1.5 transition-colors group"
            >
              <span>Explore full stack</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Marquee Track */}
        <TechMarquee />
      </section>

      {/* 4. What We Do (Preview of services) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#7c1be2] bg-[#f3e8ff] px-3.5 py-1.5 rounded-[4px] border border-[#7c1be2]/25 inline-block mb-3">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-[48px] font-bold tracking-[-0.03em] text-[#0a0a0a] leading-[1.1]">
              Enterprise Software & AI Capabilities
            </h2>
            <p className="mt-3 text-[#6b7385] text-[16px] leading-[1.5] tracking-tight">
              We specialize across five pivotal software verticals to solve complex business operations and open up high-growth revenue streams.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] font-mono text-xs uppercase tracking-wider font-semibold bg-white hover:bg-[#f3e8ff] border border-[#7c1be2] text-[#7c1be2] shadow-sm transition-all w-fit"
          >
            <span>View All Services</span>
            <ArrowUpRight className="w-4 h-4 text-[#7c1be2]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.slice(0, 3).map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </section>

      {/* 5. Featured Product Section (Caartzee) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[6px] bg-white border border-black/[0.12] p-8 sm:p-12 shadow-wild-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 text-[#7c1be2] text-[11px] font-mono uppercase tracking-wider font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7c1be2]"></span>
                <span>Featured SaaS Innovation</span>
              </div>
              
              <h2 className="text-3xl sm:text-[48px] font-bold text-[#0a0a0a] tracking-[-0.03em] leading-[1.1]">
                {featuredProduct.name}
              </h2>
              
              <p className="text-[18px] text-[#7c1be2] font-semibold tracking-tight">
                {featuredProduct.tagline}
              </p>

              <p className="text-[#6b7385] text-[15px] leading-[1.5] tracking-[-0.01em]">
                {featuredProduct.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {featuredProduct.keyHighlights.slice(0, 4).map((hl, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-[13px] text-[#0a0a0a] font-normal">
                    <CheckCircle2 className="w-4 h-4 text-[#7c1be2] shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="px-6 py-2.5 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] shadow-sm hover:shadow-md transition-all inline-flex items-center gap-2"
                >
                  <span>Explore Caartzee Showcase</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href={featuredProduct.externalLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold text-[#0a0a0a] hover:bg-[#f3e8ff] bg-white border border-black/20 hover:border-[#7c1be2] hover:text-[#7c1be2] shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-[6px] bg-[#fafafa] border border-black/15 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-black/10">
                  <div className="w-10 h-10 rounded-[4px] bg-white border border-black/10 flex items-center justify-center p-1 shadow-sm shrink-0 overflow-hidden">
                    <img
                      src="/caartzee logo.webp"
                      alt="Caartzee Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-[14px] font-bold text-[#0a0a0a]">Caartzee WhatsApp Commerce</h4>
                    <p className="text-[11px] font-mono text-[#7c1be2]">Automated AI Store</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-[4px] text-[13px] text-[#1e2544] border border-black/10 leading-relaxed shadow-xs">
                  "Hi Sarah! You left items in your cart. Complete your order now with 10% off using code <strong>SAVE10</strong>!"
                </div>

                <div className="p-3 rounded-[4px] bg-white border border-black/10 flex items-center justify-between text-[13px] font-mono">
                  <span className="text-[#6b7385]">Conversion Lift:</span>
                  <span className="font-bold text-[#7c1be2]">+38%</span>
                </div>

                <div className="w-full py-2 bg-[#7c1be2] hover:bg-[#6713be] text-white text-center rounded-[4px] font-mono font-bold text-[12px] uppercase tracking-wider shadow-sm transition-colors">
                  Direct One-Tap Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call to Action Banner (Craft-Wild High Contrast Pattern with Logo Purple Accent) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="relative rounded-[6px] bg-[#0a0a0a] border border-black p-10 sm:p-14 text-center shadow-xl overflow-hidden text-white">
          <div className="absolute inset-0 craft-grid-bg opacity-15 pointer-events-none" />

          <h2 className="text-3xl sm:text-[48px] font-bold text-white tracking-[-0.03em] leading-[1.1] relative z-10 max-w-3xl mx-auto">
            Have an idea? Let's build something extraordinary together.
          </h2>

          <p className="mt-4 text-[#b3b9ca] text-[16px] leading-[1.5] max-w-2xl mx-auto relative z-10">
            From technical discovery to production deployment, {SITE_CONFIG.companyName} is ready to translate your vision into scalable enterprise reality.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 relative z-10">
            <Link
              to="/contact"
              className="px-7 py-3 rounded-[6px] font-mono text-xs uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] shadow-sm hover:shadow-md transition-all flex items-center gap-2 group"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="px-7 py-3 rounded-[6px] font-mono text-xs uppercase tracking-wider font-semibold text-white bg-transparent hover:bg-white/10 border border-white/30 transition-all"
            >
              <span>About {SITE_CONFIG.shortName}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
