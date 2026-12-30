import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { useLiveClock } from '../lib/useLiveClock';
import { StarburstMark } from './StarburstMark';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'archive', label: 'ARCHIVE' },
  { id: 'contact', label: 'CONTACT', arrow: true },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const time = useLiveClock(PROFILE.timezone);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [spin, setSpin] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setSpin(window.scrollY * 0.14);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/92 backdrop-blur-md border-b border-[#F4F3EF]/14 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Left Identity */}
          <button
            type="button"
            onClick={() => handleLink('hero')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div
              style={{ transform: `rotate(${spin}deg)` }}
              className="transition-transform duration-100 will-change-transform"
            >
              <StarburstMark className="w-8 h-8 md:w-9 md:h-9" monogram />
            </div>
            <div className="leading-[0.95]">
              <div className="font-condensed text-[15px] md:text-[17px] tracking-wide uppercase text-[#F4F3EF] group-hover:text-[#EF3E2C] transition-colors">
                {PROFILE.displayName}
              </div>
              <div className="font-mono text-[9px] md:text-[10px] tracking-[0.12em] uppercase text-[#9A9992]">
                SDE &amp; AI/ML ENGINEER
              </div>
            </div>
          </button>

          {/* Center Location + Live Clock */}
          <div className="hidden md:flex items-center gap-2 font-mono text-[10px] lg:text-[11px] tracking-[0.1em] uppercase text-[#F4F3EF]/85 whitespace-nowrap">
            <span>{PROFILE.location}</span>
            <Clock className="w-3.5 h-3.5 text-[#EF3E2C] shrink-0" />
            <span className="tabular-nums">{time || 'IST'}</span>
          </div>

          {/* Right Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="font-condensed text-[15px] tracking-wider uppercase text-[#F4F3EF] hover:text-[#EF3E2C] transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                {idx === 0 && (
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#EF3E2C] mr-1" />
                )}
                {item.label}
                {item.arrow && <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#F4F3EF]/25 text-[#F4F3EF] hover:bg-[#EF3E2C] hover:text-[#050505] hover:border-[#EF3E2C] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Brutalist Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#EF3E2C] text-[#050505] flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#050505]/25 pb-4">
              <div className="flex items-center gap-2.5">
                <StarburstMark className="w-8 h-8" fill="#050505" coreColor="#EF3E2C" monogram />
                <span className="font-condensed text-lg tracking-wider">{PROFILE.displayName}</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 border border-[#050505] inline-flex items-center justify-center hover:bg-[#050505] hover:text-[#F4F3EF] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto py-8">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className="text-left font-condensed text-5xl uppercase tracking-tight border-b border-[#050505]/20 pb-3 flex items-baseline justify-between active:opacity-70"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs tracking-widest">0{idx + 1}</span>
                </button>
              ))}
            </nav>

            <div className="font-mono text-[11px] uppercase tracking-widest flex flex-col gap-1 border-t border-[#050505]/25 pt-4">
              <span>{PROFILE.location} · {time || 'IST'}</span>
              <a href={`mailto:${PROFILE.email}`} className="underline underline-offset-4">
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
