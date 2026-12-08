import { useMemo, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { useActiveSection } from './hooks/useActiveSection';

export function App() {
  const sectionIds = useMemo(
    () => ['hero', 'about', 'skills', 'projects', 'services', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);
  const [selectedService, setSelectedService] = useState('');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <div className="section-divider" aria-hidden="true" />
        <About />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <Projects />
        <div className="section-divider" aria-hidden="true" />
        <Services onSelectService={setSelectedService} />
        <div className="section-divider" aria-hidden="true" />
        <Contact selectedService={selectedService} />
      </main>

      <Footer />
    </>
  );
}

export default App;
