import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-dark-900 min-h-screen text-slate-200 selection:bg-primary-500/30">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
        <Contact />
      </main>
      
      <footer className="py-8 text-center text-slate-500 border-t border-dark-800 bg-dark-900">
        <p className="px-6 text-sm">
          &copy; {new Date().getFullYear()} Muhammad Imam Sudais. Built with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;
