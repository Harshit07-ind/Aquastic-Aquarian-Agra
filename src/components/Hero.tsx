import React from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, Phone } from 'lucide-react';
import { IMAGES } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-blue/60 via-deep-blue/40 to-deep-blue z-10" />
        <img 
          src={IMAGES.HERO} 
          alt="Aquarium Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 text-yellow-400 text-sm mb-6">
            <div className="flex tracking-wider">★★★★★</div>
            <span className="text-white opacity-60 ml-2">4.2 (70+ Reviews)</span>
          </div>

          <h1 className="font-display text-5xl md:text-8xl font-bold mb-6 leading-[0.85] tracking-tighter aqua-glow">
            Aquastic<br/><span className="text-gradient">Aquarian</span>
          </h1>
          
          <p className="max-w-md mx-auto text-lg text-white/60 mb-10 font-medium leading-relaxed">
            Your premium destination for exotic freshwater fish, designer tanks, and luxury pet accessories in the heart of Tajganj.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#categories"
              className="w-full sm:w-auto px-10 py-5 btn-glow text-deep-blue rounded-xl font-bold text-sm tracking-widest uppercase hover:scale-105 transition-all flex items-center justify-center gap-2 group"
            >
              Shop Collection
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Aquastic+Aquarian+Agra+JD+Hospital+Shaheed+Nagar"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-5 glass-card rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              View Store
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-aqua to-transparent" />
      </div>
    </section>
  );
};
