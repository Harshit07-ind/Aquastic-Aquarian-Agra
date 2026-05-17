import React from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';

export const Categories: React.FC = () => {
  return (
    <section id="categories" className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Product <span className="text-gradient">Categories</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Discover our extensive range of premium aquatic products and pet essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative h-80 rounded-[2rem] overflow-hidden cursor-pointer shadow-xl border border-white/5 bg-white/5"
            >
              <img 
                src={category.image} 
                alt={category.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-transparent to-transparent z-10" />
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <span className="text-[10px] uppercase tracking-widest text-aqua font-bold mb-2 block">Premium</span>
                <h3 className="text-xl font-bold mb-1 tracking-tight">{category.title}</h3>
                <div className="flex justify-between items-end">
                  <p className="text-[10px] uppercase text-white/30 tracking-widest font-bold group-hover:text-aqua transition-colors">
                    Discover More
                  </p>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-aqua group-hover:text-deep-blue transition-all">
                    →
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
