
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIConsultant from './components/AIConsultant';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen circuit-bg flex flex-col">
      <Navbar onNavigate={setActiveSection} activeSection={activeSection} />
      
      <main className="flex-grow pt-16">
        <section id="home">
          <Hero />
        </section>

        <section id="skills" className="py-20 bg-slate-900/50">
          <Skills />
        </section>

        <section id="projects" className="py-20">
          <Projects />
        </section>

        <section id="ai-consultant" className="py-20 bg-slate-900/50">
          <AIConsultant />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
