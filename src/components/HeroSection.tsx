import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Eye, Layers, ShieldAlert } from 'lucide-react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { HeroScene3D } from './HeroScene3D';
import { MagneticButton } from './MagneticButton';
import { useReducedMotion } from '../lib/useReducedMotion';

interface HeroSectionProps {
  activeProjectIndex: number;
  setActiveProjectIndex: React.Dispatch<React.SetStateAction<number>>;
  onOpenProject: (project: ProjectItem) => void;
  onNavigate: (id: string) => void;
}

const BADGE_ICONS = [Cpu, ShieldAlert, Layers, Eye];

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeProjectIndex,
  setActiveProjectIndex,
  onOpenProject,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const activeProject = PROJECTS[activeProjectIndex];

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  const handlePrev = () =>
    setActiveProjectIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  const handleNext = () =>
    setActiveProjectIndex((prev) => (prev + 1) % PROJECTS.length);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full bg-[#050505] text-[#F4F3EF] flex flex-col justify-between pt-20 pb-5 overflow-hidden border-b border-[#F4F3EF]/14"
    >
      {/* Subtle architectural edge grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="hidden lg:block absolute left-10 top-0 bottom-0 w-px bg-[#F4F3EF]/6" />
        <div className="hidden lg:block absolute right-10 top-0 bottom-0 w-px bg-[#F4F3EF]/6" />
      </div>

      {/* Main Centerpiece Area */}
      <div className="relative flex-1 flex items-center justify-center max-w-[1600px] w-full mx-auto px-4 md:px-10 py-6 md:py-10">
        {/* Framed 3D Sculpture Viewport (homage to reference central portrait frame!) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[560px] md:max-w-[640px] lg:max-w-[680px] aspect-[1/1.02] sm:aspect-[1.06/1] border border-[#F4F3EF]/18 overflow-hidden shadow-[0_0_120px_rgba(239,62,44,0.16)]"
        >
          <HeroScene3D mode={activeProject.accentMode} />

          {/* Corner technical ticks */}
          <span className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#F4F3EF]/75 bg-[#050505]/70 px-2 py-1 border border-[#F4F3EF]/15">
            FIG.{activeProject.index} // {activeProject.shortTitle}
          </span>
          <span className="absolute top-3 right-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#EF3E2C] bg-[#050505]/70 px-2 py-1 border border-[#EF3E2C]/40">
            INTERACTIVE 3D
          </span>
          <span className="hidden sm:inline-flex absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#C8C7C0] bg-[#050505]/80 px-2.5 py-1 border border-[#F4F3EF]/12 whitespace-nowrap">
            DRAG TO ORBIT · {activeProject.period}
          </span>
        </motion.div>

        {/* Monumental Overlapping Brutalist Typography (cutting right across the 3D frame!) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-2 md:px-6 z-10">
          <div className="hero-stagger font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#EF3E2C] bg-[#050505]/85 px-3 py-1 mb-3 border border-[#EF3E2C]/35">
            {PROFILE.displayName} · B.TECH CSE (AI/ML)
          </div>

          <h1
            ref={titleRef}
            className="hero-stagger font-wide font-black uppercase text-center text-[#F4F3EF] mix-blend-normal select-none leading-[0.86] tracking-[-0.045em] drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)]"
            style={{
              fontSize: 'clamp(2.85rem, 9.6vw, 8.8rem)',
            }}
          >
            <span className="block">ENGINEERING</span>
            <span className="block text-[#F4F3EF]">
              WHAT&apos;S <span className="text-[#EF3E2C]">NEXT.</span>
            </span>
          </h1>
        </div>

        {/* Left Side Supporting Copy & Secondary CTA (desktop anchored cleanly beside 3D frame!) */}
        <div className="hidden lg:flex hero-stagger flex-col items-start gap-3 absolute left-8 xl:left-10 bottom-10 z-20 max-w-[205px]">
          <p className="font-condensed text-[14px] leading-[1.15] tracking-wide uppercase text-[#F4F3EF] bg-[#050505]/65 pr-2 py-1">
            {PROFILE.roleLine}
          </p>
          <div className="flex flex-col items-start gap-2.5">
            <MagneticButton
              onClick={() => onNavigate('work')}
              className="editorial-link font-condensed text-xs tracking-wider uppercase text-[#F4F3EF] hover:text-[#EF3E2C] cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>
            <MagneticButton
              href={PROFILE.resumes.sde.url}
              download={PROFILE.resumes.sde.filename}
              className="editorial-link font-condensed text-xs tracking-wider uppercase text-[#9A9992] hover:text-[#F4F3EF] cursor-pointer"
            >
              <span>Download Resume</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Right Side Case Study Quick-Jump + Connect CTA */}
        <div className="hidden lg:flex hero-stagger flex-col items-end gap-3 absolute right-8 xl:right-10 bottom-10 z-20">
          <MagneticButton
            onClick={() => onOpenProject(activeProject)}
            className="editorial-link font-condensed text-sm tracking-wider uppercase text-[#F4F3EF] hover:text-[#EF3E2C] cursor-pointer bg-[#050505]/65 pl-2"
          >
            <span>Inspect {activeProject.shortTitle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            onClick={() => onNavigate('contact')}
            className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#EF3E2C] hover:text-[#F4F3EF] transition-colors cursor-pointer bg-[#050505]/65 px-1.5 py-0.5"
          >
            Let&apos;s Connect ↗
          </MagneticButton>
        </div>
      </div>

      {/* Mobile & Tablet CTAs stacked cleanly */}
      <div className="lg:hidden px-5 pb-4 flex flex-col gap-3 z-20">
        <p className="font-condensed text-sm uppercase tracking-wider text-[#F4F3EF]/90 text-center">
          {PROFILE.roleLine}
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="bg-[#EF3E2C] text-[#050505] font-condensed uppercase text-sm tracking-wider py-3 px-4 inline-flex items-center justify-center gap-1.5"
          >
            Explore Work <ArrowUpRight className="w-4 h-4" />
          </button>
          <a
            href={PROFILE.resumes.sde.url}
            download={PROFILE.resumes.sde.filename}
            className="border border-[#F4F3EF]/35 text-[#F4F3EF] font-condensed uppercase text-sm tracking-wider py-3 px-4 inline-flex items-center justify-center gap-1.5"
          >
            Resume <ArrowDown className="w-4 h-4" />
          </a>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9992] hover:text-[#EF3E2C] text-center py-1"
        >
          Let&apos;s Connect ↗
        </button>
      </div>

      {/* Bottom Interactive Dock (directly honoring screenshot 1's sticker selector bar!) */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto px-5 md:px-10 pt-3 border-t border-[#F4F3EF]/10 flex items-center justify-between gap-4">
        {/* Left quick links */}
        <div className="hidden sm:flex items-center gap-5 font-condensed text-xs tracking-wider uppercase">
          <button
            type="button"
            onClick={() => onNavigate('archive')}
            className="text-[#F4F3EF] hover:text-[#EF3E2C] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span className="grid grid-cols-2 gap-0.5 w-2.5 h-2.5">
              <span className="bg-current" />
              <span className="bg-current" />
              <span className="bg-current" />
              <span className="bg-current" />
            </span>
            Archive
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-[#9A9992] hover:text-[#F4F3EF] transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            Explore <ArrowDown className="w-3 h-3" />
          </button>
        </div>

        {/* Center Interactive Project Sticker/Badge Selector */}
        <div className="flex items-center gap-2 sm:gap-3 mx-auto sm:mx-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project mode"
            className="w-8 h-8 inline-flex items-center justify-center text-[#9A9992] hover:text-[#F4F3EF] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {PROJECTS.map((proj, idx) => {
              const Icon = BADGE_ICONS[idx % BADGE_ICONS.length];
              const isActive = idx === activeProjectIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProjectIndex(idx)}
                  aria-label={`Select ${proj.title}`}
                  title={proj.title}
                  className={`relative group w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 flex items-center justify-center transition-all duration-250 cursor-pointer ${
                    isActive
                      ? 'bg-[#EF3E2C] border-[#F4F3EF] text-[#050505] scale-110 shadow-[0_0_24px_rgba(239,62,44,0.65)]'
                      : 'bg-[#121212] border-[#F4F3EF]/25 text-[#F4F3EF] hover:border-[#EF3E2C] hover:scale-105'
                  }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
                  {isActive && (
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#F4F3EF]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project mode"
            className="w-8 h-8 inline-flex items-center justify-center text-[#9A9992] hover:text-[#F4F3EF] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Project Index Counter */}
        <div className="hidden sm:flex items-center gap-2.5 font-condensed text-xs tracking-wider tabular-nums">
          <span className="text-[#F4F3EF]">{activeProject.index}</span>
          <span className="w-8 h-px bg-[#F4F3EF]/40 inline-block relative overflow-hidden">
            <span
              className="absolute inset-y-0 left-0 bg-[#EF3E2C] transition-all duration-300"
              style={{ width: `${((activeProjectIndex + 1) / PROJECTS.length) * 100}%` }}
            />
          </span>
          <span className="text-[#9A9992]">0{PROJECTS.length}</span>
        </div>
      </div>
    </section>
  );
};
