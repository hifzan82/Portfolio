import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Education } from '../components/Education';
import { Skills } from '../components/Skills';
import { Projects } from '../components/Projects';
import { Achievements } from '../components/Achievements';
import { Resume } from '../components/Resume';
import { Contact } from '../components/Contact';

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Mohd Hifzan — Software Engineer Portfolio';
  }, []);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main id="main-content">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Achievements />
      <Resume />
      <Contact />
    </main>
  );
}
