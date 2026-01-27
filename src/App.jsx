import { HelmetProvider } from 'react-helmet-async';

import Navbar from './components/Navbar';
import Hero from './components/Hero';

import Projects from './components/Projects';
import DSJourney from './components/sections/DSJourney';
import Skills from './components/Skills';
import Accolades from './components/sections/Accolades';
import MyNarrative from './components/sections/MyNarrative';
import Contact from './components/sections/Contact';

function App() {
  return (
    <HelmetProvider>
      <div className="bg-black min-h-screen text-white selection:bg-blue-500/30 selection:text-blue-100 font-sans">
        <Navbar />
        <Hero />

        {/* Animated Section between Hero and Workflow */}


        <Projects />
        <DSJourney />
        <Skills />
        <Accolades />
        <MyNarrative />
        <Contact />

        <footer className="py-8 bg-zinc-950 border-t border-white/5 text-center px-4">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Siddhant Karnawat. All Rights Reserved.</p>
        </footer>
      </div>
    </HelmetProvider>
  )
}

export default App
