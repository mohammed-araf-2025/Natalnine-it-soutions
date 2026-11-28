import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#1e2544] selection:bg-[#7c1be2] selection:text-white relative overflow-x-clip">
      {/* Precision craft-wild grid background */}
      <div className="fixed inset-0 craft-grid-bg pointer-events-none opacity-60 z-0" />

      {/* Top Banner Notice: High-contrast technical bar with logo purple accent */}
      <Link
        to="/services"
        className="group bg-[#0a0a0a] text-white text-[12px] font-mono py-2 px-4 text-center font-normal flex items-center justify-center gap-2 relative z-50 border-b border-white/10 hover:bg-[#121212] transition-colors cursor-pointer"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#9333ea] animate-pulse"></span>
        <span className="text-white/90">Next-Gen Enterprise Engineering & AI Solutions for Global Teams.</span>
        <span className="text-[#a855f7] group-hover:text-[#c084fc] font-semibold underline underline-offset-2 ml-1 flex items-center gap-1">
          Learn more &rarr;
        </span>
      </Link>

      {/* Sticky High-Contrast Swiss Navigation Header */}
      <Navbar />

      {/* Main Content View with 1440px container alignment */}
      <main className="flex-1 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
