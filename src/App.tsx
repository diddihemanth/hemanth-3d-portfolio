import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyOverlay } from './components/CaseStudyOverlay';
import { GitHubArchiveSection } from './components/GitHubArchiveSection';
import { SkillsSection } from './components/SkillsSection';
import { AchievementsCertsSection } from './components/AchievementsCertsSection';
import { ContactSection } from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    // Subtle scroll-linked parallax polish via GSAP ScrollTrigger
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();
    });
    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#050505] text-[#F4F3EF] relative overflow-x-clip">
      <Navbar onNavigate={scrollToSection} />

      <main>
        <HeroSection
          activeProjectIndex={activeProjectIndex}
          setActiveProjectIndex={setActiveProjectIndex}
          onOpenProject={setSelectedProject}
          onNavigate={scrollToSection}
        />

        <AboutSection onNavigate={scrollToSection} />

        <ProjectsSection onOpenProject={setSelectedProject} />

        <GitHubArchiveSection />

        <SkillsSection />

        <AchievementsCertsSection />
      </main>

      <ContactSection />

      {/* Full-bleed Vermilion Case Study Overlay */}
      <CaseStudyOverlay
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
