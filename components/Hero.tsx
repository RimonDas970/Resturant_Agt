import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image - Defined in tailwind config as 'hero-pattern' 
          Swap image URL in index.html tailwind.config script if needed.
          Current: https://images.unsplash.com/photo-1514362545857-3bc16549766b
      */}
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat bg-fixed transform scale-105 animate-pulse-slow"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-gold font-sans text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in-up">
          Situated at Hotel Welcome Palace
        </h2>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mb-6 animate-fade-in-up delay-100">
          Agartala’s Most <span className="text-gold italic">Vibrant</span> Culinary Escape
        </h1>
        <p className="font-sans text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Experience the perfect blend of Park Street sophistication and lush natural serenity.
        </p>
        <div className="animate-fade-in-up delay-300">
          <a 
            href="#contact" 
            className="inline-block border-2 border-gold text-gold hover:bg-gold hover:text-charcoal px-8 py-3 md:px-10 md:py-4 text-sm md:text-base font-bold uppercase tracking-widest transition-all duration-300"
          >
            Reserve a Table
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;