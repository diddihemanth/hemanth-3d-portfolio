import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS, ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenProject }) => {
  const [p1, p2, p3, p4] = PROJECTS;

  return (
    <section
      id="work"
      className="relative w-full bg-[#050505] text-[#F4F3EF] pt-16 pb-24 md:pb-32 overflow-hidden border-b border-[#F4F3EF]/14"
    >
      {/* Cropped Giant Brutalist Display Band (echoing screenshot 3 top crop!) */}
      <div className="w-full overflow-hidden select-none pointer-events-none border-b border-[#F4F3EF]/16 mb-6">
        <div
          className="font-wide font-black uppercase text-[#F4F3EF] whitespace-nowrap leading-[0.72] tracking-[-0.05em] translate-y-[18%]"
          style={{ fontSize: 'clamp(4.2rem, 15.5vw, 15rem)' }}
        >
          SELECTED<span className="text-[#EF3E2C]">.</span>WORK
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        {/* Index Header Bar */}
        <div className="flex items-center justify-between gap-4 pb-10 font-condensed text-xs md:text-sm tracking-[0.12em] uppercase">
          <span className="text-[#F4F3EF]">Four Engineering &amp; Research Studies</span>
          <span className="inline-flex items-center gap-2 text-[#F4F3EF]">
            <span className="grid grid-cols-2 gap-0.5 w-2.5 h-2.5 text-[#EF3E2C]">
              <span className="bg-current" />
              <span className="bg-current" />
              <span className="bg-current" />
              <span className="bg-current" />
            </span>
            Project Index ({PROJECTS.length})
          </span>
        </div>

        {/* Row 1: Asymmetric Large Left (01 ReviewX) + Offset Smaller Right (02 Backdoor IoT) — matching screenshot 3! */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-20 md:mb-28">
          <div className="lg:col-span-7">
            <ProjectCard project={p1} onOpen={onOpenProject} aspect="aspect-[16/10]" />
          </div>
          <div className="lg:col-span-5 lg:pb-6">
            <ProjectCard project={p2} onOpen={onOpenProject} aspect="aspect-[16/10]" />
          </div>
        </div>

        {/* Full-Width Vermilion Editorial Divider Statement */}
        <div className="my-12 py-6 border-y border-[#F4F3EF]/14 overflow-hidden">
          <div className="flex w-max animate-marquee font-condensed uppercase text-2xl md:text-4xl tracking-wide text-[#F4F3EF]/85 whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-6 mr-6">
                <span>AST + MULTI-AGENT LLM</span>
                <span className="text-[#EF3E2C]">✦</span>
                <span>ADVERSARIAL ML SECURITY</span>
                <span className="text-[#EF3E2C]">✦</span>
                <span>96-RUN FACTORIAL PYTORCH</span>
                <span className="text-[#EF3E2C]">✦</span>
                <span>OPENXR / META XR THERAPY</span>
                <span className="text-[#EF3E2C]">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Row 2: Offset Smaller Left (03 MLP Study) + Large Right (04 VR Amblyopia) — matching screenshot 6! */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-16 md:mt-24">
          <div className="lg:col-span-5 lg:pt-8">
            <ProjectCard project={p3} onOpen={onOpenProject} aspect="aspect-[16/10]" />
          </div>
          <div className="lg:col-span-7">
            <ProjectCard project={p4} onOpen={onOpenProject} aspect="aspect-[16/10]" />
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{
  project: ProjectItem;
  onOpen: (p: ProjectItem) => void;
  aspect: string;
}> = ({ project, onOpen, aspect }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="group cursor-pointer"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      aria-label={`Open case study for ${project.title}`}
    >
      <div className={`relative w-full ${aspect} overflow-hidden bg-[#101010] border border-[#F4F3EF]/14`}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          loading="lazy"
        />

        {/* Hover Vermilion Curtain & Tag */}
        <div className="absolute inset-0 bg-[#EF3E2C]/0 group-hover:bg-[#EF3E2C]/18 transition-colors duration-400 pointer-events-none" />

        {/* Corner Index Tag */}
        <div className="absolute top-3.5 left-3.5 bg-[#050505]/90 border border-[#F4F3EF]/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F3EF]">
          {project.index} // {project.period}
        </div>

        {/* Highlight metric pill */}
        <div className="absolute top-3.5 right-3.5 bg-[#EF3E2C] text-[#050505] font-condensed text-xs tracking-wider uppercase px-2.5 py-1">
          {project.metrics[1]?.value ?? project.metrics[0]?.value}
        </div>

        {/* Bottom overlay stack pills on hover */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap gap-1.5 opacity-95 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
          {project.stack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="bg-[#050505]/92 text-[#F4F3EF] border border-[#F4F3EF]/25 font-mono text-[9px] uppercase tracking-wider px-2 py-1"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Brutalist Hairline Caption Bar (matching screenshot 3 & 6!) */}
      <div className="flex items-baseline justify-between gap-4 pt-3.5 pb-2 border-b border-[#F4F3EF]/16 group-hover:border-[#EF3E2C] transition-colors">
        <div className="min-w-0">
          <div className="font-condensed text-xl md:text-2xl uppercase tracking-wide text-[#F4F3EF] group-hover:text-[#EF3E2C] transition-colors truncate">
            {project.index} / {project.title}
          </div>
          <p className="text-xs md:text-sm text-[#9A9992] mt-1 line-clamp-2 max-w-[60ch]">
            {project.tagline}
          </p>
        </div>

        <span className="shrink-0 font-condensed text-[11px] md:text-xs uppercase tracking-wider text-[#F4F3EF]/85 group-hover:text-[#EF3E2C] inline-flex items-center gap-1 transition-colors">
          <span className="hidden sm:inline">{project.category.split(',')[0]}</span>
          <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
};
