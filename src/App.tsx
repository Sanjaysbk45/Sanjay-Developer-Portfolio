import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHubSection';
import { Hero } from './components/Hero';
import { LinkedInSection } from './components/LinkedInSection';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GitHubSection />
        <LinkedInSection />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
