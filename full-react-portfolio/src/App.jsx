import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="bg-slate-900 text-white">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </div>
  );
}