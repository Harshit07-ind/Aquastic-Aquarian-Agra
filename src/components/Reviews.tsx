import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { REVIEWS } from '../constants';

export const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-gradient">Customers Say</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Honest feedback from our valued fish enthusiasts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-10 bg-aqua/5 border-aqua/10 relative overflow-hidden"
            >
              <div className="text-4xl text-aqua opacity-20 mb-4 font-serif">"</div>
              <p className="text-white/80 italic leading-relaxed mb-10 relative z-10 font-medium">
                {review.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aqua to-emerald" />
                <div>
                  <div className="text-sm font-bold tracking-tight">{review.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Verified Customer</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
