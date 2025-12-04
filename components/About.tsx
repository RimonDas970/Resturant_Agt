import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="w-full md:w-1/2 space-y-6 order-2 md:order-1">
            <div className="space-y-2">
              <span className="text-gold font-sans uppercase tracking-widest text-sm">Our Vibe</span>
              <h2 className="font-serif text-3xl md:text-5xl text-white font-bold leading-tight">
                Where Nature Meets <br/>
                <span className="text-emerald italic">Nightlife</span>
              </h2>
            </div>
            
            <p className="text-gray-400 font-sans leading-relaxed">
              Step into The Social Klub and leave the city noise behind. We've curated a unique space that merges the high energy of a premium lounge with the tranquility of nature.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-0.5 bg-emerald mt-3"></div>
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">Lush Green Lawn</h3>
                  <p className="text-sm text-gray-400">An open-air sanctuary perfect for evening cocktails under the stars.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-0.5 bg-gold mt-3"></div>
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">Karaoke & Lounge</h3>
                  <p className="text-sm text-gray-400">State-of-the-art sound systems for when you want to sing your heart out.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-1/2 order-1 md:order-2 relative">
            <div className="absolute -inset-4 border-2 border-gold/30 rounded-none z-0 hidden md:block transform translate-x-4 translate-y-4"></div>
            {/* Adjusted height to h-[500px] md:h-[700px] to better fit vertical phone shots */}
            <div className="relative z-10 overflow-hidden h-[500px] md:h-[700px] w-full shadow-2xl">
               {/* 
                  Updated to a reliable URL matching a lounge interior.
                  To use your own file:
                  1. Place your photo in the public folder
                  2. Change src to "/your-photo-name.jpg"
               */}
              <img 
                src="https://images.unsplash.com/photo-1560624052-449f5ddf0c31?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                alt="The Social Klub Interior" 
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                onError={(e) => {
                  e.currentTarget.src = "https://via.placeholder.com/600x800/1a1a1a/D4AF37?text=Interior+Shot";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;