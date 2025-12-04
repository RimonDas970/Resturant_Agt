import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuHighlights from './components/MenuHighlights';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-charcoal text-white font-sans selection:bg-gold selection:text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;