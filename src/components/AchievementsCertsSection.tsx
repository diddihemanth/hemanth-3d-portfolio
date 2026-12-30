import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  CertificateItem,
  PROFILE,
} from '../data/portfolio';

export const AchievementsCertsSection: React.FC = () => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="achievements"
      className="relative w-full bg-[#050505] text-[#F4F3EF] py-20 md:py-28 lg:py-32 border-b border-[#F4F3EF]/14 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#F4F3EF]/16">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EF3E2C] mb-3">
              Verified Credentials &amp; Problem Solving
            </div>
            <h2
              className="font-condensed uppercase text-[#F4F3EF] leading-[0.86]"
              style={{ fontSize: 'clamp(3rem, 6.8vw, 6.2rem)' }}
            >
              PROOF &amp; CREDENTIALS.
            </h2>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9992]">
            {CERTIFICATES.length} Verified Certificate · 446+ Combined CP Problems
          </div>
        </div>

        {/* Asymmetric Split: Achievements Left + Certificates Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-12">
          {/* Left: Giant Editorial Achievements */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="divide-y divide-[#F4F3EF]/16 border-b border-[#F4F3EF]/16">
              {ACHIEVEMENTS.map((ach, idx) => (
                <motion.div
                  key={ach.platform}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className="font-condensed text-[#EF3E2C] leading-none shrink-0 tabular-nums"
                      style={{ fontSize: 'clamp(3.2rem, 6vw, 5.2rem)' }}
                    >
                      {ach.metric}
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9992]">
                        {ach.platform}
                      </div>
                      <h3 className="font-condensed text-2xl md:text-3xl uppercase text-[#F4F3EF] leading-tight mt-0.5">
                        {ach.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#C8C7C0] mt-1 max-w-[46ch]">
                        {ach.detail}
                      </p>
                    </div>
                  </div>

                  {ach.url && (
                    <a
                      href={ach.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${ach.platform} profile`}
                      className="shrink-0 w-10 h-10 border border-[#F4F3EF]/25 group-hover:bg-[#EF3E2C] group-hover:border-[#EF3E2C] group-hover:text-[#050505] inline-flex items-center justify-center transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Coursework Strip */}
            <div className="mt-8 pt-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A9992] flex items-center gap-2 mb-3">
                <BookOpen className="w-3.5 h-3.5 text-[#EF3E2C]" />
                Core Computer Science Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.coursework.map((course) => (
                  <span
                    key={course}
                    className="border border-[#F4F3EF]/22 bg-[#0F0F0F] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F3EF]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Certifications Showcase (easy to extend via CERTIFICATES array!) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EF3E2C] flex items-center gap-2">
              <Award className="w-4 h-4" />
              Verified Certifications
            </div>

            {CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                className="bg-[#F4F3EF] text-[#050505] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
              >
                {/* Certificate Visual Replica Header / Embedded PDF Trigger */}
                <div className="border-2 border-[#050505]/15 bg-white p-6 relative overflow-hidden">
                  {/* Decorative guilloché-inspired corner accents */}
                  <div className="absolute top-0 right-0 w-24 h-28 bg-[#E4E7EC] border-l border-b border-[#050505]/10 flex flex-col items-center justify-center p-2">
                    <span className="font-mono text-[8px] uppercase tracking-widest text-center text-[#050505]/70 leading-tight">
                      Course Certificate
                    </span>
                    <div className="w-11 h-11 rounded-full border-2 border-[#050505] flex items-center justify-center mt-2">
                      <span className="font-sans font-bold text-[8px] lowercase tracking-tight">
                        {cert.platform}
                      </span>
                    </div>
                  </div>

                  <div className="pr-24">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#0056D2] font-bold">
                      {cert.issuer}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#555] mt-1">
                      Completed {cert.completedDate}
                    </div>
                    <h3 className="font-condensed text-3xl uppercase text-[#050505] leading-[0.95] mt-4">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#444] mt-2 leading-relaxed">
                      Awarded to <strong>{PROFILE.fullName}</strong> · Identity confirmed via {cert.platform}.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-[#050505]/12">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 bg-[#050505]/6 border border-[#050505]/15"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Bar */}
                <div className="pt-3 px-1 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 font-condensed text-xs uppercase tracking-wider text-[#050505] hover:text-[#EF3E2C] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Preview PDF</span>
                  </button>

                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#050505] text-[#F4F3EF] hover:bg-[#EF3E2C] hover:text-[#050505] font-condensed text-xs uppercase tracking-wider px-3 py-1.5 transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}

            {/* Modular Future Slot Hint */}
            <div className="border border-dashed border-[#F4F3EF]/22 p-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9992]">
              <span>Credential ID // {CERTIFICATES[0].credentialId}</span>
              <span>Extensible Registry</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real PDF Certificate Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setPreviewCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[960px] h-[85vh] bg-[#0F0F0F] border border-[#F4F3EF]/25 flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#F4F3EF]/16">
                <div>
                  <div className="font-condensed text-lg uppercase text-[#F4F3EF]">
                    {previewCert.title}
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[#9A9992]">
                    {previewCert.issuer} · {previewCert.completedDate}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={previewCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#EF3E2C] text-[#050505] font-condensed text-xs uppercase tracking-wider px-3 py-1.5 inline-flex items-center gap-1"
                  >
                    Verify <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="w-9 h-9 border border-[#F4F3EF]/25 text-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#050505] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={previewCert.fileUrl}
                title={previewCert.title}
                className="flex-1 w-full bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
