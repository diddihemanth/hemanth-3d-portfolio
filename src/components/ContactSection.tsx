import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLiveClock } from '../lib/useLiveClock';
import { MagneticButton } from './MagneticButton';

export const ContactSection: React.FC = () => {
  const time = useLiveClock(PROFILE.timezone);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const links = [
    { label: 'GitHub', sub: `@${PROFILE.socials.githubUsername}`, href: PROFILE.socials.github, external: true },
    { label: 'LinkedIn', sub: 'hemanth-diddi-81797731a', href: PROFILE.socials.linkedin, external: true },
    { label: 'LeetCode', sub: '200+ Problems · C/C++', href: PROFILE.socials.leetcode, external: true },
    { label: 'CodeChef', sub: '246 Problems · 50-Day Streak', href: PROFILE.socials.codechef, external: true },
    { label: 'SDE Resume', sub: 'Download PDF', href: PROFILE.resumes.sde.url, download: PROFILE.resumes.sde.filename },
    { label: 'ML Resume', sub: 'Download PDF', href: PROFILE.resumes.ml.url, download: PROFILE.resumes.ml.filename },
  ];

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#EF3E2C] text-[#050505] pt-20 md:pt-28 pb-10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Top Tag */}
        <div className="flex items-center justify-between border-b border-[#050505]/25 pb-5 mb-10 md:mb-14">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-bold">
            Open for SDE &amp; AI/ML Internships
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] hidden sm:inline">
            {PROFILE.university} · {PROFILE.location}
          </span>
        </div>

        {/* Monumental Brutalist Headline */}
        <h2
          className="font-condensed uppercase text-[#050505] leading-[0.84] tracking-[-0.02em] mb-10 md:mb-14"
          style={{ fontSize: 'clamp(3.2rem, 11vw, 10.2rem)' }}
        >
          LET&apos;S BUILD
          <br />
          SOMETHING
          <br />
          MEANINGFUL.
        </h2>

        {/* Direct Email + Copy Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#050505]/25 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#050505]/75">
              Direct Contact
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 font-condensed text-2xl sm:text-4xl md:text-5xl uppercase tracking-tight underline decoration-2 underline-offset-8 hover:opacity-75 transition-opacity break-all"
              >
                <Mail className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 hidden sm:inline" />
                {PROFILE.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={copyEmail}
                className="inline-flex items-center gap-2 bg-[#050505] text-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#050505] font-mono text-[11px] uppercase tracking-wider px-4 py-2.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#EF3E2C]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </MagneticButton>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider border border-[#050505]/45 px-4 py-2.5 hover:bg-[#050505] hover:text-[#F4F3EF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Hairline-Ruled Social & Resume Links */}
          <div className="lg:col-span-5 border-t border-[#050505]/30">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                download={item.download}
                className="group py-3.5 border-b border-[#050505]/30 flex items-center justify-between gap-4 hover:px-2 hover:bg-[#050505] hover:text-[#F4F3EF] transition-all"
              >
                <span className="font-condensed text-2xl uppercase tracking-wide">
                  {item.label}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider opacity-80">
                  <span className="hidden sm:inline">{item.sub}</span>
                  {item.download ? (
                    <ArrowDown className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em]">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} · Built with React, Three.js, GSAP &amp; Framer Motion
          </span>
          <div className="flex items-center gap-6">
            <span>{PROFILE.location} · {time || 'IST'}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 font-bold hover:underline underline-offset-4 cursor-pointer"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
