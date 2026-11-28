import React from 'react';
import { 
  ArrowUpRight,
  CheckCircle2,
  Send,
  ShoppingCart,
  CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductItem } from '../data/products';
import { IconRenderer } from './IconRenderer';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="relative rounded-[6px] bg-white p-8 sm:p-12 border border-black/[0.12] shadow-wild-card overflow-hidden">
      {/* Decorative craft ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[250px] bg-gradient-to-r from-[#7c1be2]/15 via-[#9333ea]/10 to-transparent blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#f3e8ff] border border-[#7c1be2]/25 text-[#7c1be2] text-[11px] font-mono uppercase tracking-wider font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c1be2]"></span>
            <span>{product.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-[48px] font-bold text-[#0a0a0a] tracking-[-0.03em] leading-[1.1]">
            {product.name}
          </h2>
          <p className="text-[17px] text-[#7c1be2] font-semibold tracking-tight">
            {product.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={product.externalLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] shadow-sm transition-all transform hover:-translate-y-0.5"
          >
            <span>Explore {product.name}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main Showcase Layout: Left Story / Right Interactive Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        
        {/* Left Column: Description & Key Highlights */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[#6b7385] text-[15px] leading-[1.6]">
            {product.description}
          </p>

          <div className="space-y-3 pt-2">
            <h4 className="text-[10px] uppercase font-mono tracking-widest font-bold text-[#0a0a0a]">
              Why Businesses Choose {product.name}
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {product.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-[4px] bg-[#fafafa] border border-black/10 text-[13.5px] text-[#0a0a0a]">
                  <CheckCircle2 className="w-4 h-4 text-[#7c1be2] shrink-0" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-4">
            {product.metrics.map((metric, idx) => (
              <div key={idx} className="p-3.5 rounded-[4px] bg-[#fafafa] border border-black/10 text-center">
                <div className="text-[24px] font-bold font-mono text-[#7c1be2] tracking-tight">
                  {metric.value}
                </div>
                <div className="text-[11px] text-[#6b7385] mt-1 font-medium leading-tight">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Realistic WhatsApp UI Mockup */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md rounded-[6px] bg-[#0c1317] border border-black/20 p-4 shadow-2xl relative overflow-hidden"
          >
            {/* WhatsApp Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4 px-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-white/20 flex items-center justify-center p-1 shadow-md overflow-hidden shrink-0">
                  <img
                    src="/caartzee logo.webp"
                    alt="Caartzee Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold text-white flex items-center gap-1.5">
                    Caartzee Store Bot
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping"></span>
                  </h4>
                  <p className="text-[11px] text-emerald-400 font-mono">Verified Business Account</p>
                </div>
              </div>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-emerald-300">
                Live
              </span>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 text-xs mb-4 font-sans">
              {/* Bot Message */}
              <div className="bg-[#1f2c34] text-slate-200 p-3.5 rounded-[4px] rounded-tl-none max-w-[85%] space-y-2 border border-white/5">
                <p>Hello! Welcome to our store. How can we help you today?</p>
                <div className="p-2 rounded bg-[#111b21] border border-white/5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#7c1be2]/20 border border-[#7c1be2]/40 flex items-center justify-center text-[#9333ea]">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">Smart Wireless Pro</div>
                    <div className="text-[11px] text-emerald-400 font-bold font-mono">$149.00</div>
                  </div>
                  <button className="px-2.5 py-1 text-[11px] bg-emerald-600 text-white rounded font-semibold">
                    Add
                  </button>
                </div>
              </div>

              {/* User Message */}
              <div className="ml-auto bg-[#005c4b] text-white p-3 rounded-[4px] rounded-tr-none max-w-[75%]">
                <p>Added! Can I pay via one-tap WhatsApp checkout?</p>
                <span className="text-[9px] text-emerald-200 float-right mt-1 font-mono">10:42 AM ✓✓</span>
              </div>

              {/* Bot Message with payment & confirmation */}
              <div className="bg-[#1f2c34] text-slate-200 p-3.5 rounded-[4px] rounded-tl-none max-w-[88%] space-y-2.5 border border-white/5">
                <p className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> Instant WhatsApp Checkout Ready
                </p>
                <div className="bg-[#111b21] p-2.5 rounded border border-white/5 space-y-1.5 font-mono">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">Total (Incl. Taxes):</span>
                    <span className="font-bold text-white">$149.00</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">Shopify Order ID:</span>
                    <span className="text-slate-300">#CZ-88219</span>
                  </div>
                </div>
                <div className="w-full py-2 bg-emerald-600 text-white text-center rounded font-mono font-bold text-xs tracking-wider uppercase">
                  Complete One-Click Pay
                </div>
              </div>
            </div>

            {/* Input bar */}
            <div className="flex items-center gap-2 bg-[#1f2c34] rounded-[4px] px-3 py-1.5 border border-white/5">
              <span className="text-xs text-slate-400 flex-1">Type a message...</span>
              <div className="w-6 h-6 rounded bg-emerald-600 flex items-center justify-center text-white">
                <Send className="w-3 h-3" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Highlighted Features Grid */}
      <div className="border-t border-black/[0.08] pt-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h3 className="text-2xl font-bold text-[#0a0a0a] tracking-tight">
            Comprehensive Suite of WhatsApp Commerce Capabilities
          </h3>
          <p className="text-[#6b7385] text-sm mt-2">
            Engineered from the ground up to automate every touchpoint from acquisition to fulfillment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {product.features.map((feature, i) => (
            <div
              key={i}
              className="p-5 rounded-[4px] bg-[#fafafa] border border-black/10 hover:border-[#7c1be2] hover:shadow-wild-card transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-[4px] bg-white border border-black/15 flex items-center justify-center mb-3 text-[#7c1be2]">
                  <IconRenderer name={feature.icon} className="w-4 h-4" />
                </div>
                <h4 className="text-[14px] font-bold text-[#0a0a0a] mb-1.5">
                  {feature.title}
                </h4>
                <p className="text-[12px] text-[#6b7385] leading-[1.5]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
