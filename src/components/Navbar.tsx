import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../config';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Our Products', path: '/products' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-40 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-black/10 py-3 shadow-sm'
          : 'bg-white/80 backdrop-blur-sm border-black/[0.08] py-4'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with Technical Swiss layout */}
          <Link
            to="/"
            className="flex items-center gap-3.5 group focus:outline-none"
          >
            <img
              src={SITE_CONFIG.logoUrl}
              alt={`${SITE_CONFIG.companyName} logo`}
              className="h-8 sm:h-9 w-auto object-contain transition-opacity group-hover:opacity-85"
            />
            <div className="h-5 w-px bg-black/15 hidden sm:block" />
            <div className="flex flex-col">
              <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.03em] text-[#0a0a0a] flex items-center gap-1.5">
                {SITE_CONFIG.companyName}
              </span>
              <span className="text-[10px] tracking-wider uppercase font-mono text-[#7c1be2] font-semibold">
                Private Limited
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative px-3.5 py-1.5 text-[14px] font-medium tracking-[-0.01em] rounded-[4px] transition-all duration-150 ${
                    isActive
                      ? 'text-[#7c1be2] bg-[#f3e8ff] font-semibold'
                      : 'text-[#6b7385] hover:text-[#7c1be2] hover:bg-black/[0.02]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: Logo-Matching Purple Button (#7c1be2) */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className="relative inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[6px] font-mono text-[11px] font-semibold tracking-wider uppercase text-white bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-[6px] text-[#0a0a0a] hover:bg-black/5 transition-colors border border-black/10"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-black/10 bg-white px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-[4px] text-[15px] transition-colors ${
                      isActive
                        ? 'text-[#7c1be2] bg-[#f3e8ff] font-semibold'
                        : 'text-[#6b7385] hover:text-[#7c1be2] hover:bg-black/[0.02]'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <div className="pt-4 mt-2 border-t border-black/10">
                <Link
                  to="/contact"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-[6px] font-mono text-[12px] uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] transition-all"
                >
                  <span>Get started with Natalnine</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
