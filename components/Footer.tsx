import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black pt-20 pb-10 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="font-serif text-3xl font-bold text-gold tracking-wider inline-block border-2 border-gold p-2">
              TSK
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Agartala’s premier destination for fine dining and vibrant nightlife. Experience the luxury of The Social Klub.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-gold flex-shrink-0 mt-1" />
                <span className="text-sm">
                  Post Office Chowmuhani, Hari Ganga Basak Rd,<br />
                  Agartala, Tripura, India
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={20} className="text-gold flex-shrink-0" />
                <a href="tel:+919077009995" className="text-sm hover:text-white transition-colors">+91 90770 09995</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail size={20} className="text-gold flex-shrink-0" />
                <a href="mailto:info@thesocialklub.com" className="text-sm hover:text-white transition-colors">info@thesocialklub.com</a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl">Opening Hours</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span>Mon - Thu</span>
                <span className="text-white">12:00 PM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Fri - Sun</span>
                <span className="text-white">12:00 PM - 12:00 AM</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-900 text-gold italic">
                Happy Hours: 4:00 PM - 7:00 PM
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 text-center">
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} The Social Klub. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;