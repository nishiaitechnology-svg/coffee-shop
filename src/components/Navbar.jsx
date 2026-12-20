import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { CAFE_INFO, NAV_LINKS, scrollToSection } from '../data/cafeData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (targetId) => {
    setMobileOpen(false);
    scrollToSection(targetId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#D5C2A5]/10 bg-[#100D0B]/75 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-serif text-lg tracking-[0.28em] text-[#F5EFE6] hover:text-[#87966B] transition-colors"
        >
          {CAFE_INFO.brandName}
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.targetId}>
              <button
                type="button"
                onClick={() => handleNavClick(link.targetId)}
                className={`text-[11px] font-medium tracking-[0.22em] transition-colors pb-1 ${
                  link.targetId === 'home'
                    ? 'border-b border-[#D6C3A5]/70 text-[#F5EFE6]'
                    : 'text-[#D6C3A5]/75 hover:text-[#F5EFE6]'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden text-[#D5C2A5] hover:text-[#F5EFE6]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-[#D5C2A5]/10 bg-[#100D0B]/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col px-6 py-5 space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.targetId}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.targetId)}
                    className="text-xs tracking-[0.24em] text-[#D5C2A5] hover:text-[#87966B] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
