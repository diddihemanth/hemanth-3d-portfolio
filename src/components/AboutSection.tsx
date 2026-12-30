import React from 'react';
import { ArrowDown, ArrowUpRight, GraduationCap, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { StarburstMark } from './StarburstMark';
import { MagneticButton } from './MagneticButton';

interface AboutSectionProps {
  onNavigate: (id: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="about"
      className="relative w-full bg-[#050505] text-[#F4F3EF] py-20 md:py-28 lg:py-36 border-b border-[#F4F3EF]/14 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Typographic Statement (directly echoing screenshot 2!) */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="font-condensed text-sm tracking-[0.14em] uppercase text-[#F4F3EF] mb-5 flex items-center gap-3">
              <span className="inline-block w-8 h-[2px] bg-[#EF3E2C]" />
              <span>Hello, I&apos;m {PROFILE.fullName}</span>
            </div>

            <h2
              className="font-condensed uppercase text-[#F4F3EF] leading-[0.9] tracking-[-0.02em] mb-8"
              style={{ fontSize: 'clamp(2.8rem, 6.2vw, 5.8rem)' }}
            >
              I BUILD SYSTEMS
              <br />
              MEANT TO THINK,
              <br />
              <span className="text-[#EF3E2C]">VERIFY</span>, SCALE
              <br />
              AND SHIP.
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-[#D8D7D0] max-w-[60ch] mb-8">
              {PROFILE.bio}
            </p>

            {/* Dual Resume Download Cards (real uploaded PDFs!) */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 max-w-[600px]">
              <a
                href={PROFILE.resumes.sde.url}
                download={PROFILE.resumes.sde.filename}
                className="group border border-[#F4F3EF]/25 bg-[#0F0F0F] hover:bg-[#EF3E2C] hover:border-[#EF3E2C] hover:text-[#050505] p-4 transition-all duration-250 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-condensed text-lg uppercase tracking-wide flex items-center gap-2">
                    SDE Resume
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9A9992] group-hover:text-[#050505]/80 mt-0.5">
                    Full-Stack · FastAPI · React
                  </div>
                </div>
                <ArrowDown className="w-5 h-5 shrink-0 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href={PROFILE.resumes.ml.url}
                download={PROFILE.resumes.ml.filename}
                className="group border border-[#F4F3EF]/25 bg-[#0F0F0F] hover:bg-[#F4F3EF] hover:border-[#F4F3EF] hover:text-[#050505] p-4 transition-all duration-250 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-condensed text-lg uppercase tracking-wide">
                    ML Resume
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#9A9992] group-hover:text-[#050505]/80 mt-0.5">
                    ML Security · LLM Eval · PyTorch
                  </div>
                </div>
                <ArrowDown className="w-5 h-5 shrink-0 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            <MagneticButton
              onClick={() => onNavigate('work')}
              className="editorial-link font-condensed text-base tracking-wider uppercase text-[#F4F3EF] hover:text-[#EF3E2C] cursor-pointer"
            >
              <span>See Selected Engineering Work</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </MagneticButton>
          </motion.div>

          {/* Right Tilted Polaroid Editorial Card + Education Dossier (echoing screenshot 2!) */}
          <motion.div
            initial={{ opacity: 0, y: 48, rotate: -1 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[440px]">
              {/* White-bordered tilted poster photo card */}
              <div className="bg-[#F4F3EF] p-3 pb-4 shadow-[0_30px_80px_rgba(0,0,0,0.65)] rotate-[1.8deg] hover:rotate-0 transition-transform duration-500">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0F0F0F]">
                  <img
                    src={PROFILE.aboutImage}
                    alt="Minimalist editorial geometric engineering graphic representing Hemanth Diddi"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* High-contrast overlay caption stamped onto poster */}
                  <div className="absolute top-4 left-4 bg-[#050505] text-[#F4F3EF] font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1">
                    {PROFILE.university}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-[#EF3E2C] text-[#050505] font-condensed text-2xl px-3 py-1 leading-none">
                    CGPA {PROFILE.cgpa}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 px-1 text-[#050505]">
                  <span className="font-condensed text-sm uppercase tracking-wider">
                    {PROFILE.fullName}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    {PROFILE.graduation}
                  </span>
                </div>
              </div>

              {/* Signature Starburst Badge overlapping bottom-left corner (matching screenshot 2!) */}
              <div className="absolute -bottom-8 -left-6 md:-left-10 w-24 h-24 md:w-28 md:h-28 drop-shadow-[0_12px_28px_rgba(0,0,0,0.6)] animate-[spin_26s_linear_infinite]">
                <StarburstMark
                  className="w-full h-full"
                  fill="#F4F3EF"
                  coreColor="#050505"
                  monogram
                />
              </div>
            </div>

            {/* Spoken Languages strip */}
            <div className="w-full max-w-[440px] mt-14 pt-6 border-t border-[#F4F3EF]/16">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9992] flex items-center gap-2 mb-3">
                <Languages className="w-3.5 h-3.5 text-[#EF3E2C]" />
                Spoken Languages
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {PROFILE.spokenLanguages.map((item) => (
                  <div key={item.language} className="flex items-baseline justify-between border-b border-[#F4F3EF]/10 pb-1">
                    <span className="font-medium text-[#F4F3EF]">{item.language}</span>
                    <span className="font-mono text-[10px] uppercase text-[#9A9992]">{item.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Hairline-Ruled Education Timeline */}
        <div className="mt-20 pt-10 border-t border-[#F4F3EF]/16">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EF3E2C] flex items-center gap-2 mb-6">
            <GraduationCap className="w-4 h-4" />
            Education Dossier
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#F4F3EF]/16">
            {EDUCATION.map((ed, idx) => (
              <div
                key={ed.institution}
                className={`${idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'} flex flex-col justify-between gap-3`}
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9992] mb-2">
                    {ed.period} · {ed.location}
                  </div>
                  <h3 className="font-condensed text-2xl md:text-3xl uppercase text-[#F4F3EF] leading-none mb-2">
                    {ed.institution}
                  </h3>
                  <p className="text-sm text-[#C8C7C0]">{ed.degree}</p>
                </div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#EF3E2C] pt-2 border-t border-[#F4F3EF]/10">
                  {ed.score}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
