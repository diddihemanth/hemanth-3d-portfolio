import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Code2, ExternalLink, Github, Radio } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { useGitHubRepos } from '../lib/useGitHubRepos';

export const GitHubArchiveSection: React.FC = () => {
  const { repos, isLive } = useGitHubRepos();
  // Prioritize the extra repositories not already showcased in the 4 core hero studies
  const ordered = [
    ...repos.filter(
      (r) =>
        !['ReviewX-AI', 'MLP_Regularization_Study', 'VR-Amblyopia'].includes(r.name)
    ),
    ...repos.filter((r) =>
      ['ReviewX-AI', 'MLP_Regularization_Study', 'VR-Amblyopia'].includes(r.name)
    ),
  ];

  const [index, setIndex] = useState(0);
  const current = ordered[index % ordered.length];

  const next = () => setIndex((prev) => (prev + 1) % ordered.length);

  return (
    <section
      id="archive"
      className="relative w-full bg-[#050505] text-[#F4F3EF] py-20 md:py-28 lg:py-32 border-b border-[#F4F3EF]/14 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Tilted White-Bordered Card Stack (directly honoring screenshot 5!) */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[480px] aspect-[1.08/1]">
              {ordered.slice(0, 3).map((_, stackOffset) => {
                const cardIdx = (index + stackOffset) % ordered.length;
                const repo = ordered[cardIdx];
                const isFront = stackOffset === 0;
                const rotate =
                  stackOffset === 0 ? -1.5 : stackOffset === 1 ? 4.5 : -5.5;
                const scale = stackOffset === 0 ? 1 : stackOffset === 1 ? 0.96 : 0.92;
                const zIndex = 30 - stackOffset * 10;

                return (
                  <motion.div
                    key={`${repo.name}-${stackOffset}`}
                    onClick={isFront ? next : undefined}
                    animate={{
                      rotate,
                      scale,
                      x: stackOffset * 10,
                      y: stackOffset * 6,
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    style={{ zIndex }}
                    className={`absolute inset-0 bg-[#F4F3EF] p-3 pb-4 shadow-[0_26px_70px_rgba(0,0,0,0.7)] flex flex-col ${
                      isFront ? 'cursor-pointer' : 'pointer-events-none opacity-85'
                    }`}
                  >
                    <div className="flex-1 bg-[#0C0C0C] text-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden cutting-mat">
                      <div className="flex items-center justify-between gap-2 relative z-10">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-[#EF3E2C] text-[#050505] px-2.5 py-1 font-bold">
                          {repo.language || 'CODE'}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#9A9992]">
                          UPDATED {repo.updated_at.slice(0, 10)}
                        </span>
                      </div>

                      <div className="relative z-10 my-auto py-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EF3E2C] mb-2">
                          github.com/{PROFILE.socials.githubUsername}
                        </div>
                        <h3 className="font-condensed text-3xl sm:text-4xl uppercase leading-[0.95] text-[#F4F3EF] break-words">
                          {repo.name.replace(/-/g, ' ').replace(/_/g, ' ')}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#C8C7C0] mt-3 leading-relaxed line-clamp-4">
                          {repo.description || 'Public repository by Diddi Hemanth.'}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[#F4F3EF]/16 font-mono text-[10px] uppercase tracking-widest">
                        <span className="inline-flex items-center gap-1.5 text-[#9A9992]">
                          <Code2 className="w-3.5 h-3.5 text-[#EF3E2C]" />
                          PUBLIC REPO
                        </span>
                        <span className="text-[#F4F3EF]">CLICK TO CYCLE →</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 px-1 text-[#050505]">
                      <span className="font-condensed text-xs uppercase tracking-wider truncate">
                        {String((index % ordered.length) + 1).padStart(2, '0')} / {repo.name}
                      </span>
                      <Github className="w-4 h-4 shrink-0" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Editorial Text & Interactive Arrow Button (directly echoing screenshot 5!) */}
          <div className="lg:col-span-6 flex flex-col items-start lg:pl-8">
            <div className="font-condensed text-xs md:text-sm tracking-[0.14em] uppercase text-[#F4F3EF] mb-3 flex items-center gap-2.5">
              <Radio className={`w-3.5 h-3.5 ${isLive ? 'text-[#EF3E2C]' : 'text-[#9A9992]'}`} />
              <span>
                {isLive ? 'Live from GitHub API' : 'Verified GitHub Snapshot'} · {repos.length} Public Repos
              </span>
            </div>

            <h2
              className="font-condensed uppercase text-[#F4F3EF] leading-[0.88] mb-5"
              style={{ fontSize: 'clamp(3rem, 6.2vw, 5.6rem)' }}
            >
              REPO
              <br />
              ARCHIVE.
            </h2>

            <p className="text-sm md:text-base text-[#C8C7C0] leading-relaxed max-w-[46ch] mb-7">
              Beyond the four flagship studies, tap through my public GitHub repositories—including an offline voice assistant (<span className="font-mono text-[#F4F3EF]">jarvis-ai</span>), Indian-city route optimization with Dijkstra &amp; Floyd-Warshall, OpenCV satellite processing, and C data structures.
            </p>

            {/* Circular Arrow Cycler (exact homage to screenshot 5!) */}
            <div className="flex items-center gap-4 mb-6">
              <button
                type="button"
                onClick={next}
                aria-label="Next GitHub repository"
                className="w-12 h-12 rounded-full border border-[#F4F3EF]/40 hover:bg-[#EF3E2C] hover:border-[#EF3E2C] hover:text-[#050505] inline-flex items-center justify-center transition-all cursor-pointer shrink-0"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="font-condensed text-sm md:text-base uppercase tracking-wider text-[#F4F3EF] truncate">
                  {String((index % ordered.length) + 1).padStart(2, '0')} / {current.name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#9A9992]">
                  {current.language || 'Repository'} · Updated {current.updated_at.slice(0, 10)}
                </div>
              </div>
            </div>

            {/* Real Links to Active Card & Profile */}
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={current.html_url}
                target="_blank"
                rel="noreferrer"
                className="editorial-link font-condensed text-sm uppercase tracking-wider text-[#F4F3EF] hover:text-[#EF3E2C]"
              >
                <span>Open Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {current.homepage && (
                <a
                  href={current.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-condensed text-sm uppercase tracking-wider text-[#EF3E2C] hover:text-[#F4F3EF]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-widest text-[#9A9992] hover:text-[#F4F3EF] transition-colors inline-flex items-center gap-1"
              >
                All on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
