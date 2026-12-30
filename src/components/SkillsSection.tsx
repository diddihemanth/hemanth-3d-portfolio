import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  PROJECTS,
  SKILL_CATEGORIES,
  SKILL_CONSTELLATION,
  SkillNode,
} from '../data/portfolio';

type FilterType = 'All' | SkillNode['category'];

const FILTERS: FilterType[] = [
  'All',
  'Languages',
  'Full-Stack',
  'AI / ML',
  'Databases',
  'Developer Tools',
];

export const SkillsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeNodeId, setActiveNodeId] = useState<string>('python');

  const activeNode =
    SKILL_CONSTELLATION.find((n) => n.id === activeNodeId) ?? SKILL_CONSTELLATION[0];

  const connections = useMemo(() => {
    const pairs: { a: SkillNode; b: SkillNode; shared: boolean }[] = [];
    for (let i = 0; i < SKILL_CONSTELLATION.length; i++) {
      for (let j = i + 1; j < SKILL_CONSTELLATION.length; j++) {
        const a = SKILL_CONSTELLATION[i];
        const b = SKILL_CONSTELLATION[j];
        const sharedProj = a.relatedProjects.some((p) => b.relatedProjects.includes(p));
        if (sharedProj && (a.isCore || b.isCore)) {
          pairs.push({ a, b, shared: sharedProj });
        }
      }
    }
    return pairs;
  }, []);

  const linkedProjects = PROJECTS.filter((p) =>
    activeNode.relatedProjects.includes(p.id)
  );

  return (
    <section
      id="skills"
      className="relative w-full bg-[#F4F3EF] text-[#050505] py-20 md:py-28 lg:py-32 border-b border-[#050505]/20 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#050505]/25">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EF3E2C] mb-3 font-bold">
              Technical Constellation · No Fake Percentages
            </div>
            <h2
              className="font-condensed uppercase text-[#050505] leading-[0.86]"
              style={{ fontSize: 'clamp(3.2rem, 7.2vw, 6.6rem)' }}
            >
              STACK &amp; TOOLING.
            </h2>
          </div>

          {/* Interactive Category Filters */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => {
              const active = item === filter;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`font-mono text-[10px] md:text-[11px] uppercase tracking-wider px-3 py-2 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#050505] text-[#F4F3EF] border-[#050505]'
                      : 'border-[#050505]/30 text-[#050505] hover:border-[#EF3E2C] hover:text-[#EF3E2C]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Technology Constellation Canvas + Node Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 border-b border-[#050505]/20 items-stretch">
          <div className="lg:col-span-8 relative bg-[#0A0A0A] border border-[#050505] aspect-[16/10] sm:aspect-[16/9] overflow-hidden cutting-mat">
            <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
              {connections.map(({ a, b }, idx) => {
                const touchesActive = a.id === activeNode.id || b.id === activeNode.id;
                const matchesFilter =
                  filter === 'All' || a.category === filter || b.category === filter;
                return (
                  <line
                    key={idx}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={touchesActive ? '#EF3E2C' : '#F4F3EF'}
                    strokeOpacity={touchesActive ? 0.85 : matchesFilter ? 0.14 : 0.04}
                    strokeWidth={touchesActive ? 0.42 : 0.18}
                  />
                );
              })}
            </svg>

            {/* Interactive Nodes */}
            {SKILL_CONSTELLATION.map((node) => {
              const isSelected = node.id === activeNode.id;
              const isDimmed = filter !== 'All' && node.category !== filter;
              const sharesProject =
                activeNode.relatedProjects.length > 0 &&
                node.relatedProjects.some((p) => activeNode.relatedProjects.includes(p));

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider whitespace-nowrap border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#EF3E2C] text-[#050505] border-[#F4F3EF] scale-110 z-20 font-bold shadow-[0_0_24px_rgba(239,62,44,0.8)]'
                      : sharesProject
                        ? 'bg-[#F4F3EF] text-[#050505] border-[#EF3E2C] z-10'
                        : node.isCore
                          ? 'bg-[#161616] text-[#F4F3EF] border-[#F4F3EF]/45 hover:border-[#EF3E2C]'
                          : 'bg-[#0F0F0F]/90 text-[#C8C7C0] border-[#F4F3EF]/22 hover:border-[#F4F3EF]'
                  } ${isDimmed ? 'opacity-20' : 'opacity-100'}`}
                >
                  {node.name}
                </button>
              );
            })}

            <div className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9A9992] bg-[#050505]/85 px-2.5 py-1 border border-[#F4F3EF]/15">
              CLICK OR HOVER ANY NODE TO TRACE PROJECT LINKS
            </div>
          </div>

          {/* Right Node Inspector */}
          <div className="lg:col-span-4 border border-[#050505] bg-[#050505] text-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EF3E2C] mb-2">
                Selected Technology
              </div>
              <motion.h3
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-condensed text-4xl sm:text-5xl uppercase leading-none text-[#F4F3EF]"
              >
                {activeNode.name}
              </motion.h3>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#9A9992] mt-2 pb-5 border-b border-[#F4F3EF]/16">
                Category // {activeNode.category}
              </div>

              <div className="mt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9992] mb-3">
                  Used in Case Studies
                </div>
                {linkedProjects.length > 0 ? (
                  <div className="flex flex-col gap-2.5">
                    {linkedProjects.map((proj) => (
                      <div
                        key={proj.id}
                        className="border border-[#F4F3EF]/20 p-3 bg-[#101010] flex items-center justify-between"
                      >
                        <div>
                          <div className="font-condensed text-lg uppercase text-[#F4F3EF]">
                            {proj.index} / {proj.shortTitle}
                          </div>
                          <div className="font-mono text-[9px] uppercase text-[#9A9992]">
                            {proj.category.split(',')[0]}
                          </div>
                        </div>
                        <span className="w-2 h-2 bg-[#EF3E2C] shrink-0" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#9A9992] leading-relaxed">
                    Core engineering tool verified from Hemanth&apos;s resumes, applied across coursework, competitive programming, and personal builds.
                  </p>
                )}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#F4F3EF]/14 font-mono text-[10px] uppercase tracking-widest text-[#9A9992] flex items-center justify-between">
              <span>NODES: {SKILL_CONSTELLATION.length}</span>
              <span>CATEGORIES: {SKILL_CATEGORIES.length}</span>
            </div>
          </div>
        </div>

        {/* Hairline-Ruled Resume Skill Matrix */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-0 md:divide-x md:divide-[#050505]/20">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const active = filter === 'All' || filter === cat.filterKey;
            return (
              <div
                key={cat.name}
                className={`${idx === 0 ? 'lg:pr-6' : idx === SKILL_CATEGORIES.length - 1 ? 'lg:pl-6' : 'lg:px-6'} ${
                  active ? 'opacity-100' : 'opacity-35'
                } transition-opacity`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EF3E2C] font-bold mb-1">
                  0{idx + 1}
                </div>
                <h3 className="font-condensed text-2xl uppercase leading-none mb-4">
                  {cat.name}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {cat.items.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono text-[11px] uppercase tracking-wider border border-[#050505]/30 px-2 py-1 bg-white/60"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
