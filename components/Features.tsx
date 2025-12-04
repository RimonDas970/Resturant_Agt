import React from 'react';
import { Mic2, Trees, Flame, UtensilsCrossed } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    id: 1,
    title: 'Live Music',
    description: 'Soulful acoustic sessions and high-energy bands every weekend.',
    icon: Mic2,
  },
  {
    id: 2,
    title: 'Outdoor Seating',
    description: 'Dine under the open sky in our beautifully landscaped lawn.',
    icon: Trees,
  },
  {
    id: 3,
    title: 'Premium Hookah',
    description: 'Exotic flavors and premium blends for a relaxing evening.',
    icon: Flame,
  },
  {
    id: 4,
    title: 'All-You-Can-Eat',
    description: 'Lavish Sunday brunches featuring global cuisines.',
    icon: UtensilsCrossed,
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-charcoal relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold/5 rounded-full filter blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.id} className="bg-charcoal-light/50 p-8 border border-white/5 hover:border-gold/50 transition-colors duration-300 group">
              <div className="w-14 h-14 bg-charcoal flex items-center justify-center rounded-full mb-6 text-gold group-hover:scale-110 transition-transform duration-300 border border-gold/20">
                <feature.icon size={28} />
              </div>
              <h3 className="font-serif text-xl text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;