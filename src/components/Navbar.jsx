import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Track scroll position to toggle background opacity
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120 }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F14]/88 backdrop-blur-xl border-b border-[#29313B]/80 shadow-[0_10px_40px_rgba(0,0,0,0.55)] rounded-full'
          : 'bg-[#0B0F14]/55 backdrop-blur-md border-b border-[#29313B]/40 rounded-full'
      }`}
    >
      {/* Top-left orange accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[1px] w-72 bg-gradient-to-r from-[#F59E0B] via-[#F59E0B]/40 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-[#111820] border border-[#29313B] group-hover:border-[#F59E0B]/70 flex items-center justify-center transition-colors shadow-glowOrangeSoft">
            <span className="font-heading font-bold text-sm tracking-wider text-orange-gradient">
              {PERSONAL_INFO.shortMark}
            </span>
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading font-bold text-base tracking-wider text-[#F5F5F5] group-hover:text-[#F59E0B] transition-colors">
              {PERSONAL_INFO.brandLogo}
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA] mt-1">
              Frontend &amp; UI/UX
            </span>
          </div>
        </a>

        {/* Center: Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="group relative overflow-hidden px-4 py-2 rounded-full text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-200"
              >
                {/* Active pill background */}
                {isActive && (
                  <motion.div
                    layoutId="navActiveIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] opacity-80"
                  />
                )}
                <span className={`relative z-10 ${isActive ? 'text-[#0B0F14]' : 'text-[#A1A1AA] group-hover:text-[#F5F5F5]'}`}> 
                  <span className="text-[10px] text-[#F59E0B]/60 mr-1.5 font-mono">{link.num}</span>
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right: CTA & Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F59E0B]/60 bg-[#111820]/90 text-xs font-heading font-semibold tracking-[0.12em] uppercase text-[#F5F5F5] hover:bg-orange-gradient hover:text-[#0B0F14] hover:border-transparent hover:shadow-glowOrange transition-all duration-300"
          >
            <span>LET'S TALK</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-xl bg-[#111820] border border-[#29313B] text-[#F5F5F5] hover:border-[#F59E0B]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#0B0F14]/95 backdrop-blur-xl border-b border-[#29313B] rounded-full mt-2 mx-4"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-full border transition-colors ${
                      isActive
                        ? 'bg-[#171E27] border-[#F59E0B]/60 text-[#F59E0B]'
                        : 'bg-[#111820]/60 border-[#29313B]/60 text-[#A1A1AA] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#F59E0B]/70">{link.num}</span>
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-full bg-orange-gradient text-[#0B0F14] font-heading font-semibold text-sm tracking-wider uppercase"
              >
                <span>LET'S TALK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
