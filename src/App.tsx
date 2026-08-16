import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SecurityConsoleModal } from './components/SecurityConsoleModal';

export function App() {
  const [consoleOpen, setConsoleOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-cyber-cyan/30 selection:text-cyan-200">
      <Navbar onOpenTerminal={() => setConsoleOpen(true)} />
      
      <main>
        <Hero onOpenTerminal={() => setConsoleOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <SecurityConsoleModal
        isOpen={consoleOpen}
        onClose={() => setConsoleOpen(false)}
      />
    </div>
  );
}

export default App;
