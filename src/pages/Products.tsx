import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  PlusCircle, 
  Layers,
  CheckCircle2, 
  Cpu
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SITE_CONFIG } from '../config';

export const Products: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Products Showcase Header */}
      <section className="relative pt-12 pb-16 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 text-[#7c1be2] text-[11px] font-mono uppercase tracking-wider font-semibold mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7c1be2]"></span>
          <span>Proprietary SaaS & Enterprise Products</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-[62px] font-bold text-[#0a0a0a] tracking-[-0.04em] leading-[1.0]"
        >
          Groundbreaking Products Built For Modern Commerce
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[16px] sm:text-[18px] text-[#6b7385] max-w-2xl mx-auto leading-[1.5] tracking-tight"
        >
          Discover our flagship software creations engineered by {SITE_CONFIG.companyName} to eliminate friction, automate customer touchpoints, and unlock untapped sales capacity.
        </motion.p>
      </section>

      {/* Flagship Product Showcase (Caartzee) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {PRODUCTS_DATA.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Scalable Product Ecosystem Placeholder / Future Products Roadmap */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-[6px] bg-white border border-dashed border-black/20 text-center relative overflow-hidden shadow-wild-sm">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 flex items-center justify-center mx-auto text-[#7c1be2]">
              <PlusCircle className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-[32px] font-bold text-[#0a0a0a] tracking-tight">
              More Enterprise Products In Development
            </h3>
            <p className="text-[#6b7385] text-[15px] leading-[1.5]">
              Our R&D division is continuously engineering state-of-the-art tools across intelligent enterprise search, automated ledger reconciliation, and AI agent monitoring.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] px-5 py-2.5 rounded-[6px] border border-[#7c1be2] shadow-sm transition-all"
              >
                <span>Partner with our Product Incubator</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Architecture FAQ / Integration Assurance */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-2xl sm:text-[32px] font-bold text-[#0a0a0a] tracking-tight">
            Enterprise Product Delivery Standards
          </h3>
          <p className="text-[#6b7385] text-sm mt-2">
            Engineered with strict security guidelines and SLA guarantees by {SITE_CONFIG.companyName}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-[6px] bg-white border border-black/[0.12] shadow-wild-sm">
            <div className="w-10 h-10 rounded-[4px] bg-[#f3e8ff] flex items-center justify-center text-[#7c1be2] mb-4 border border-[#7c1be2]/25">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-[16px] font-bold text-[#0a0a0a] mb-2">Zero-Downtime Sync</h4>
            <p className="text-[13px] text-[#6b7385] leading-[1.5]">
              Bi-directional real-time webhooks ensure inventory and payments remain synchronized across every customer channel without conflict.
            </p>
          </div>

          <div className="p-6 rounded-[6px] bg-white border border-black/[0.12] shadow-wild-sm">
            <div className="w-10 h-10 rounded-[4px] bg-[#fafafa] flex items-center justify-center text-[#7c1be2] mb-4 border border-black/15">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h4 className="text-[16px] font-bold text-[#0a0a0a] mb-2">End-to-End Encryption</h4>
            <p className="text-[13px] text-[#6b7385] leading-[1.5]">
              All messages, transactional payloads, and sensitive customer identifiers comply with strict international data protection standards.
            </p>
          </div>

          <div className="p-6 rounded-[6px] bg-white border border-black/[0.12] shadow-wild-sm">
            <div className="w-10 h-10 rounded-[4px] bg-[#f3e8ff] flex items-center justify-center text-[#7c1be2] mb-4 border border-[#7c1be2]/25">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-[16px] font-bold text-[#0a0a0a] mb-2">Autonomous Fallback</h4>
            <p className="text-[13px] text-[#6b7385] leading-[1.5]">
              Equipped with smart AI failovers and automated human escalation routing whenever specialized customer support is required.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
