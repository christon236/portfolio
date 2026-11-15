import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { ConnectPage } from './pages/ConnectPage';
import { CaseStudyPage } from './pages/CaseStudyPage';

export type Page = 'home' | 'connect' | 'project';

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (!element) return;
  const offset = 90;
  const top = element.getBoundingClientRect().top - document.body.getBoundingClientRect().top - offset;
  window.scrollTo({ top, behavior: 'smooth' });
};

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [projectId, setProjectId] = useState<string>('');

  // Hash routing: #/connect, #/project/<id>, or #<section> on the home page
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      const lower = hash.toLowerCase();
      const projectMatch = hash.match(/^#\/project\/([\w-]+)/);

      if (lower === '#/connect' || lower === '#connect') {
        setCurrentPage('connect');
        window.scrollTo({ top: 0 });
      } else if (projectMatch) {
        setProjectId(projectMatch[1]);
        setCurrentPage('project');
        window.scrollTo({ top: 0 });
      } else {
        setCurrentPage('home');
        // Deep links / back button to a home section (e.g. #projects)
        const sectionId = hash.replace(/^#\/?/, '');
        if (sectionId) setTimeout(() => scrollToSection(sectionId), 100);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (page: 'home' | 'connect', sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'connect') {
      window.location.hash = '/connect';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = sectionId ? `${sectionId}` : '';
      if (sectionId) {
        // Wait for the home sections to render when coming from another page
        setTimeout(() => scrollToSection(sectionId), 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#07090B] text-[#F8FAFC] flex flex-col selection:bg-[#EF3F3F]/30 selection:text-white font-sans">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1 max-w-[1480px] w-full mx-auto px-4 md:px-8">
        {currentPage === 'home' && (
          <div className="flex flex-col gap-6 md:gap-8 pb-12">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Contact />
          </div>
        )}
        {currentPage === 'connect' && (
          <ConnectPage onNavigateHome={(sectionId) => handleNavigate('home', sectionId)} />
        )}
        {currentPage === 'project' && (
          <CaseStudyPage projectId={projectId} onNavigateHome={(sectionId) => handleNavigate('home', sectionId)} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
