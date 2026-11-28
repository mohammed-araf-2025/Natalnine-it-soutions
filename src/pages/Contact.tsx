import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck
} from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { ContactForm } from '../components/ContactForm';
import { LinkedinIcon, InstagramIcon } from '../components/SocialIcons';

export const Contact: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Contact Header */}
      <section className="relative pt-12 pb-8 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#fafafa] border border-black/15 text-[#0a0a0a] text-[11px] font-mono uppercase tracking-wider font-semibold mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#d8ff00] border border-black/30"></span>
          <span>Start the Conversation</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-[62px] font-bold text-[#0a0a0a] tracking-[-0.04em] leading-[1.0]"
        >
          Let's Build Something Great Together.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-[16px] sm:text-[18px] text-[#6b7385] max-w-2xl mx-auto leading-[1.5] tracking-tight"
        >
          Have a complex technical requirement or looking to explore an enterprise product integration? Tell us about your project and we will prepare a dedicated technical briefing.
        </motion.p>
      </section>

      {/* Main Form & Contact Information Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact & Location info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-[6px] bg-white border border-black/[0.12] p-8 space-y-6 shadow-wild-card">
              <h3 className="text-[22px] font-bold text-[#0a0a0a] tracking-tight">
                Contact Information
              </h3>
              <p className="text-[14px] text-[#6b7385] leading-[1.5]">
                Connect directly with our engineering and partnership office. We respond promptly during standard operating windows.
              </p>

              <div className="space-y-5 pt-2">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[4px] bg-[#fafafa] border border-black/15 flex items-center justify-center text-[#0a0a0a] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#6b7385] font-semibold block">
                      Email Inquiries
                    </span>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="text-[15px] font-semibold text-[#0a0a0a] hover:underline transition-colors"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[4px] bg-[#fafafa] border border-black/15 flex items-center justify-center text-[#0a0a0a] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#6b7385] font-semibold block">
                      Direct Phone
                    </span>
                    <a
                      href={`tel:${SITE_CONFIG.contactPhone}`}
                      className="text-[15px] font-semibold text-[#0a0a0a] hover:underline transition-colors"
                    >
                      {SITE_CONFIG.contactPhone}
                    </a>
                  </div>
                </div>

                {/* Office Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[4px] bg-[#fafafa] border border-black/15 flex items-center justify-center text-[#0a0a0a] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#6b7385] font-semibold block">
                      Corporate Headquarters
                    </span>
                    <p className="text-[14px] text-[#1e2544] leading-snug">
                      {SITE_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[4px] bg-[#fafafa] border border-black/15 flex items-center justify-center text-[#0a0a0a] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#6b7385] font-semibold block">
                      Operating Hours
                    </span>
                    <p className="text-[14px] font-mono text-[#6b7385]">
                      {SITE_CONFIG.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-black/[0.08]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6b7385] font-semibold block mb-3">
                  Developer & Ecosystem Channels
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={SITE_CONFIG.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-[4px] bg-[#fafafa] border border-black/15 text-[#0a0a0a] hover:bg-[#7c1be2] hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-[4px] bg-[#fafafa] border border-black/15 text-[#0a0a0a] hover:bg-[#7c1be2] hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* NDA & Assurance Notice */}
            <div className="p-6 rounded-[6px] bg-white border border-black/[0.12] shadow-wild-sm flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#0a0a0a] shrink-0 mt-0.5" />
              <div className="text-[13px] text-[#6b7385] leading-relaxed">
                <strong className="text-[#0a0a0a] block mb-0.5">Strict Confidentiality</strong>
                All proprietary concepts, architecture diagrams, and commercial discussions are secured under non-disclosure provisions.
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};
