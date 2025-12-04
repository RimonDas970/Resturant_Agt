import React from 'react';
import { MenuItem } from '../types';

const menuItems: MenuItem[] = [
  {
    id: 1,
    title: 'Chicken Ala Kiev',
    category: 'Continental',
    description: 'Tender chicken breast rolled with cold butter and herbs, breaded and fried to golden perfection.',
    // Golden fried chicken dish
    image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', 
  },
  {
    id: 2,
    title: 'Butter Masala Platter',
    category: 'Indian',
    description: 'Rich, creamy tomato gravy served with fresh tandoori naan. A classic comfort.',
    // Curry and Naan visualization
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
  },
  {
    id: 3,
    title: 'Spicy Chilli Chicken',
    category: 'Asian',
    description: 'Tender chunks tossed in a bold soy-chilli sauce with fresh peppers and onions.',
    // Red sauce Asian chicken
    image: 'https://images.unsplash.com/photo-1567510615292-b875a687f8aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
  },
];

const MenuHighlights: React.FC = () => {
  return (
    <section id="menu" className="py-20 bg-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-sans uppercase tracking-widest text-sm">Gastronomy</span>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-bold mt-2">Signature Delights</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div key={item.id} className="group bg-charcoal shadow-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="h-64 overflow-hidden relative">
                 {/* Image Overlay */}
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                 <img 
                   src={item.image} 
                   alt={item.title} 
                   className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                   onError={(e) => {
                     e.currentTarget.src = `https://via.placeholder.com/800x600/1a1a1a/D4AF37?text=${encodeURIComponent(item.title)}`;
                   }}
                 />
                 <span className="absolute top-4 right-4 z-20 bg-gold text-charcoal text-xs font-bold px-3 py-1 uppercase tracking-wider">
                   {item.category}
                 </span>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl text-white mb-3 group-hover:text-gold transition-colors">{item.title}</h3>
                <p className="text-gray-400 font-sans text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <button className="text-white text-sm uppercase tracking-widest border-b border-gold pb-1 hover:text-gold transition-colors">
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <a href="#" className="inline-block bg-transparent border border-gray-600 text-gray-300 px-8 py-3 hover:border-gold hover:text-gold transition-colors uppercase text-sm tracking-widest">
             See Full Menu
           </a>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;