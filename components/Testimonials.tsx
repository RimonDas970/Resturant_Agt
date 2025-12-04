import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

const reviews: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Das',
    role: 'Local Guide',
    content: "Hands down the best ambiance in Agartala. The lawn is magical at night, and the Dum Biryani is authentic. A true upscale experience.",
  },
  {
    id: 2,
    name: 'Rahul Sen',
    role: 'Food Blogger',
    content: "The cocktails are top-notch and the live music adds such a great vibe. It feels like a slice of a metro city right here in Tripura.",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[#121212]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <Quote size={48} className="text-gold/20 mx-auto mb-4" />
           <h2 className="font-serif text-3xl md:text-4xl text-white">Guest Experiences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {reviews.map((review) => (
            <div key={review.id} className="relative bg-charcoal p-8 rounded-sm">
              <div className="absolute -top-3 left-8">
                 <div className="bg-gold p-1 rounded-full">
                   <Quote size={12} className="text-charcoal fill-current" />
                 </div>
              </div>
              <p className="text-gray-300 italic font-serif text-lg mb-6 leading-relaxed">
                "{review.content}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-600 rounded-full overflow-hidden">
                    {/* Placeholder Avatar */}
                    <img src={`https://picsum.photos/seed/${review.id}/100`} alt={review.name} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h4 className="text-gold font-bold text-sm uppercase tracking-wide">{review.name}</h4>
                    <span className="text-gray-500 text-xs">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;