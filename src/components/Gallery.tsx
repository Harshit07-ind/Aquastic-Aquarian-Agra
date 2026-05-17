import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../constants';

export const Gallery: React.FC = () => {
  const images = [
    { src: IMAGES.FISH, title: 'Rare Discus' },
    { src: IMAGES.HERO, title: 'Main Display' },
    { src: IMAGES.TANK, title: 'Aquascaping' },
    { src: IMAGES.STORE, title: 'Our Store' },
    { src: IMAGES.ACCESSORIES, title: 'Premium Hardware' },
    { src: 'https://images.unsplash.com/photo-1544254807-68b37e89100c?q=80&w=800&auto=format&fit=crop', title: 'Healthy Food' },
  ];

  return (
    <section id="gallery" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Showcase <span className="text-gradient">Gallery</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            A glimpse into the beautiful underwater worlds we've helped create.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-3xl overflow-hidden group border border-white/10 shadow-lg break-inside-avoid"
            >
              <img 
                src={image.src} 
                alt={image.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-aqua/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="bg-black/80 px-4 py-2 rounded-full text-sm font-bold border border-aqua/30">
                  {image.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
