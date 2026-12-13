import { useEffect, useState } from 'react';
import { About } from './components/About';
import { BeyondCoding } from './components/BeyondCoding';
import { CertificationsAndProfiles } from './components/CertificationsAndProfiles';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfessionalJourney } from './components/ProfessionalJourney';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('praneesha-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('praneesha-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="editorial-grain min-h-screen bg-ivory-50 text-charcoal-800 transition-colors duration-300 dark:bg-charcoal-950 dark:text-ivory-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-charcoal-900 focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-ivory-50"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <ProfessionalJourney />
        <CertificationsAndProfiles />
        <BeyondCoding />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
