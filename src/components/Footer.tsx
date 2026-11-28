import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight, 
  Clock 
} from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { LinkedinIcon, InstagramIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#ffffff] border-t border-black/[0.12] text-[#1e2544] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Company Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <img
                src={SITE_CONFIG.logoUrl}
                alt={`${SITE_CONFIG.companyName} logo`}
                className="h-8 sm:h-9 w-auto object-contain group-hover:opacity-85 transition-opacity"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-[-0.03em] text-[#0a0a0a]">
                  {SITE_CONFIG.companyName}
                </span>
                <span className="text-[10px] tracking-wider uppercase font-mono text-[#7c1be2] font-semibold">
                  Private Limited
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#6b7385] leading-relaxed max-w-sm">
              Architecting scalable software, custom ERP platforms, autonomous AI agents, and conversational commerce experiences that transform enterprise performance.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={SITE_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-[6px] bg-white border border-black/15 flex items-center justify-center text-[#0a0a0a] hover:bg-[#7c1be2] hover:text-white hover:border-[#7c1be2] transition-all shadow-xs"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-[6px] bg-white border border-black/15 flex items-center justify-center text-[#0a0a0a] hover:bg-[#7c1be2] hover:text-white hover:border-[#7c1be2] transition-all shadow-xs"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono font-bold text-[#0a0a0a] uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/products" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Our Products</Link>
              </li>
              <li>
                <Link to="/about" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Solutions & Specialization */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono font-bold text-[#0a0a0a] uppercase tracking-wider">
              Specializations
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Web Development</Link>
              </li>
              <li>
                <Link to="/services" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Mobile App Engineering</Link>
              </li>
              <li>
                <Link to="/services" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">AI Agent Workflows</Link>
              </li>
              <li>
                <Link to="/services" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Solidity Blockchain</Link>
              </li>
              <li>
                <Link to="/services" className="text-[#6b7385] hover:text-[#7c1be2] transition-colors">Custom Enterprise ERP</Link>
              </li>
              <li>
                <Link to="/products" className="text-[#7c1be2] font-semibold hover:text-[#6713be] inline-flex items-center gap-1 group">
                  <span>Caartzee Platform</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-mono font-bold text-[#0a0a0a] uppercase tracking-wider">
              Connect With Us
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-6 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#7c1be2]" />
                </div>
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#1e2544] hover:text-[#7c1be2] hover:underline transition-colors font-medium">
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#7c1be2]" />
                </div>
                <a href={`tel:${SITE_CONFIG.contactPhone}`} className="text-[#1e2544] hover:text-[#7c1be2] hover:underline transition-colors font-medium">
                  {SITE_CONFIG.contactPhone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 flex items-center justify-center shrink-0 pt-0.5">
                  <MapPin className="w-4 h-4 text-[#7c1be2]" />
                </div>
                <span className="text-[#1e2544] leading-relaxed max-w-sm">
                  {SITE_CONFIG.officeAddress}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#7c1be2]" />
                </div>
                <span className="text-[#6b7385] font-mono text-xs">
                  {SITE_CONFIG.workingHours}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-black/[0.08] flex flex-col md:flex-row items-center justify-between text-xs text-[#6b7385] gap-4">
          <p>© {currentYear} {SITE_CONFIG.companyName}. All rights reserved.</p>
          <div className="flex items-center gap-6 font-mono">
            <Link to="/privacy-policy" className="hover:text-[#7c1be2] transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-[#7c1be2] transition-colors">Terms of Service</Link>
            <Link to="/security-standards" className="hover:text-[#7c1be2] transition-colors">Security Standards</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
