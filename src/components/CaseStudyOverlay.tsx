import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ExternalLink,
  Github,
  Lock,
  Plus,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, ProjectItem } from '../data/portfolio';

interface CaseStudyOverlayProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const CaseStudyOverlay: React.FC<CaseStudyOverlayProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (project) {
      setActiveTabId(project.artifactTabs[0]?.id ?? '');
      setZoomOpen(false);
      scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomOpen) setZoomOpen(false);
        else if (project) onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, zoomOpen, onClose]);

  const jumpTo = (sectionId: string) => {
    const el = scrollRef.current?.querySelector(`#${sectionId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const activeTab =
    project.artifactTabs.find((t) => t.id === activeTabId) ?? project.artifactTabs[0];

  return (
    <AnimatePresence>
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 bg-[#EF3E2C] text-[#050505] overflow-hidden flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={`Case study: ${project.title}`}
      >
        {/* Sticky Sub-Nav Bar (directly honoring screenshots 7, 8, 9!) */}
        <div className="sticky top-0 z-30 bg-[#EF3E2C] border-b border-[#050505]/25 px-5 md:px-10 py-3.5">
          <div className="max-w-[1560px] mx-auto flex items-center justify-between gap-4">
            <nav className="flex items-center gap-4 md:gap-7 font-condensed text-xs md:text-sm uppercase tracking-wider overflow-x-auto">
              <button
                type="button"
                onClick={() => jumpTo('cs-scope')}
                className="underline decoration-2 underline-offset-4 cursor-pointer shrink-0"
              >
                Scope
              </button>
              <button
                type="button"
                onClick={() => jumpTo('cs-making')}
                className="hover:underline decoration-2 underline-offset-4 cursor-pointer shrink-0"
              >
                Making
              </button>
              <button
                type="button"
                onClick={() => jumpTo('cs-proofs')}
                className="hover:underline decoration-2 underline-offset-4 cursor-pointer shrink-0"
              >
                In Action
              </button>
              <button
                type="button"
                onClick={() => jumpTo('cs-links')}
                className="hover:underline decoration-2 underline-offset-4 cursor-pointer shrink-0"
              >
                Links
              </button>
            </nav>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center gap-1.5 font-condensed text-xs md:text-sm uppercase tracking-wider px-3 py-1.5 border border-[#050505] hover:bg-[#050505] hover:text-[#F4F3EF] transition-colors cursor-pointer shrink-0"
            >
              <span>Close</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Full-Bleed Vermilion Case Study Body */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="max-w-[1560px] mx-auto px-5 md:px-10 pt-10 md:pt-14 pb-20">
            {/* SCOPE Section (Screenshot 7!) */}
            <section id="cs-scope" className="pb-16 md:pb-24">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] mb-4 flex flex-wrap items-center gap-3">
                <span className="bg-[#050505] text-[#F4F3EF] px-2.5 py-1">
                  CASE STUDY {project.index} / 0{PROJECTS.length}
                </span>
                <span>{project.period}</span>
                <span>·</span>
                <span>{project.role}</span>
              </div>

              <h2
                className="font-condensed uppercase text-[#050505] leading-[0.88] tracking-[-0.02em] mb-12 md:mb-16 max-w-[16ch]"
                style={{ fontSize: 'clamp(3rem, 7.6vw, 7.2rem)' }}
              >
                {project.headline}
              </h2>

              {/* Asymmetric Offset 2-Column Editorial Narrative (Screenshot 7!) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
                <div className="md:col-span-3">
                  <div className="font-condensed uppercase text-sm tracking-wide">
                    {project.title}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#050505]/75 mt-1">
                    {project.category}
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#050505]/40 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-4 space-y-6">
                  <div>
                    <h3 className="font-condensed uppercase text-2xl md:text-3xl leading-[0.95] mb-3">
                      The Problem
                    </h3>
                    <p className="text-sm md:text-[15px] leading-relaxed text-[#050505]/90">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-condensed uppercase text-2xl md:text-3xl leading-[0.95] mb-3">
                      The Solution
                    </h3>
                    <p className="text-sm md:text-[15px] leading-relaxed text-[#050505]/90">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-5">
                  <p className="text-base md:text-lg leading-relaxed font-medium text-[#050505]">
                    {project.overview}
                  </p>

                  {/* 3 Real Metrics Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#050505]/25">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="border border-[#050505]/30 p-3 bg-[#050505]/5">
                        <div className="font-mono text-[9px] uppercase tracking-widest text-[#050505]/70">
                          {m.label}
                        </div>
                        <div className="font-condensed text-xl md:text-2xl uppercase mt-1 leading-none">
                          {m.value}
                        </div>
                        {m.note && (
                          <div className="text-[11px] text-[#050505]/75 mt-1 leading-snug">
                            {m.note}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* MAKING Section: Cutting-mat Framed Hero Artwork + Giant Wordmark (Screenshot 8!) */}
            <section id="cs-making" className="py-10 md:py-16 border-t border-[#050505]/25">
              <div className="relative max-w-[1160px] mx-auto">
                <div className="relative bg-[#050505] p-2 sm:p-3 border border-[#050505] shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full aspect-[16/10] object-cover"
                  />
                  {/* Floating Vermilion '+' Zoom Button (exact reference homage!) */}
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Inspect artwork fullscreen"
                    className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 w-11 h-11 rounded-full bg-[#EF3E2C] text-[#050505] border-2 border-[#050505] inline-flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-lg"
                  >
                    <Plus className="w-5 h-5 stroke-[2.6]" />
                  </button>
                </div>
                <div className="flex items-center justify-between pt-3 font-condensed text-xs uppercase tracking-wider">
                  <span>EXHIBIT {project.index} / {project.title}</span>
                  <span className="font-mono text-[10px]">CLICK + TO INSPECT</span>
                </div>
              </div>

              {/* Giant Black Display Wordmark (Screenshot 8!) */}
              <div className="w-full overflow-hidden mt-8 select-none pointer-events-none">
                <div
                  className="font-wide font-black uppercase text-[#050505] leading-[0.82] tracking-[-0.05em] whitespace-nowrap"
                  style={{ fontSize: 'clamp(3.2rem, 13.5vw, 13.5rem)' }}
                >
                  {project.wordmark}
                </div>
              </div>
            </section>

            {/* IN ACTION Section: Interactive Row Switcher (Screenshot 9!) */}
            <section id="cs-proofs" className="py-12 md:py-20 border-t border-[#050505]/25">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Active Detail Left Column */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#050505]/70">
                    {activeTab.tag}
                  </div>
                  <h3 className="font-condensed text-4xl md:text-5xl uppercase leading-none">
                    {activeTab.label}
                  </h3>
                  <p className="text-sm md:text-base font-medium leading-relaxed text-[#050505]">
                    {activeTab.caption}
                  </p>
                  <p className="text-sm leading-relaxed text-[#050505]/85">
                    {activeTab.detail}
                  </p>
                </div>

                {/* Right 3-Up Spec Tiles + Interactive Selector Rows */}
                <div className="lg:col-span-8">
                  {/* 3-Up Technical Stat Cards (echoing 3-up photos in screenshot 9!) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                    {activeTab.stats.map((st, idx) => (
                      <motion.div
                        key={`${activeTab.id}-${st.label}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.05 }}
                        className="bg-[#050505] text-[#F4F3EF] p-6 aspect-[4/3] sm:aspect-square flex flex-col justify-between border border-[#050505]"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EF3E2C]">
                          0{idx + 1} // {st.label}
                        </div>
                        <div className="font-condensed text-3xl md:text-4xl uppercase leading-[0.95]">
                          {st.value}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Interactive Hairline Row Switcher (matching screenshot 9!) */}
                  <div className="border-t border-[#050505]/30">
                    {project.artifactTabs.map((tab) => {
                      const active = tab.id === activeTab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTabId(tab.id)}
                          className={`w-full py-4 border-b border-[#050505]/30 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                            active ? 'text-[#050505]' : 'text-[#050505]/65 hover:text-[#050505]'
                          }`}
                        >
                          <span
                            className={`font-condensed text-xl md:text-2xl uppercase tracking-wide ${
                              active ? 'underline decoration-2 underline-offset-4' : ''
                            }`}
                          >
                            {tab.label}
                          </span>
                          <span className="inline-flex items-center gap-3 font-condensed text-xs md:text-sm uppercase tracking-widest">
                            <span>{tab.tag}</span>
                            {active && <ArrowRight className="w-5 h-5 stroke-[2.2]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Key Engineering Contributions List */}
              <div className="mt-14 pt-10 border-t border-[#050505]/25">
                <h3 className="font-condensed text-2xl md:text-3xl uppercase mb-6">
                  Key Engineering Contributions
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.contributions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3.5 items-start border border-[#050505]/25 p-4 bg-[#050505]/5"
                    >
                      <span className="font-mono text-xs font-bold bg-[#050505] text-[#F4F3EF] px-2 py-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-sm md:text-[15px] leading-relaxed text-[#050505]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* LINKS & NEXT CASE STUDY */}
            <section id="cs-links" className="pt-12 border-t border-[#050505]/25">
              <div className="flex flex-wrap items-center gap-4 mb-12">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#050505] text-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#050505] font-condensed text-base uppercase tracking-wider px-6 py-3.5 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2.5 border border-[#050505]/45 text-[#050505] font-mono text-xs uppercase tracking-wider px-5 py-3.5">
                    <Lock className="w-4 h-4" />
                    <span>{project.repoStatusNote || 'Repository not public'}</span>
                  </div>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 border-2 border-[#050505] text-[#050505] hover:bg-[#050505] hover:text-[#F4F3EF] font-condensed text-base uppercase tracking-wider px-6 py-3 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              {/* Prev / Next Project Cycle Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[#050505]/25">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group text-left p-5 border border-[#050505]/30 hover:bg-[#050505] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest opacity-70 inline-flex items-center gap-1.5">
                    <ArrowLeft className="w-3.5 h-3.5" /> Previous Study
                  </div>
                  <div className="font-condensed text-2xl md:text-3xl uppercase mt-1">
                    {prevProject.index} / {prevProject.shortTitle}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group text-right p-5 border border-[#050505]/30 hover:bg-[#050505] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest opacity-70 inline-flex items-center gap-1.5">
                    Next Study <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="font-condensed text-2xl md:text-3xl uppercase mt-1">
                    {nextProject.index} / {nextProject.shortTitle}
                  </div>
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Lightbox Zoom Modal */}
        <AnimatePresence>
          {zoomOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomOpen(false)}
              className="fixed inset-0 z-[60] bg-[#050505]/95 flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
            >
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close artwork preview"
                className="absolute top-6 right-6 w-11 h-11 border border-[#F4F3EF]/30 text-[#F4F3EF] hover:bg-[#EF3E2C] hover:text-[#050505] hover:border-[#EF3E2C] inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={project.image}
                alt={project.imageAlt}
                className="max-w-full max-h-[85vh] object-contain border border-[#F4F3EF]/20"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};
