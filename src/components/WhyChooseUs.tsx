import React from 'react';
import { motion } from 'motion/react';
import { Award, DollarSign, Heart, Package, ShieldCheck, Star } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    { icon: <Award className="w-8 h-8" />, title: "Quality Fish", text: "Directly sourced from top breeders." },
    { icon: <DollarSign className="w-8 h-8" />, title: "Affordable Prices", text: "Best rates for premium products." },
    { icon: <Heart className="w-8 h-8" />, title: "Trusted by Many", text: "Consistently high customer ratings." },
    { icon: <Package className="w-8 h-8" />, title: "Wide Variety", text: "Everything from guppies to exotics." },
    { icon: <ShieldCheck className="w-8 h-8" />, title: "Experienced Staff", text: "Expert advice on tank maintenance." },
    { icon: <Star className="w-8 h-8" />, title: "Premium Service", text: "We go above and beyond for our pets." },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Why <span className="text-gradient">Choose Us</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Experience the difference of a store that truly cares about aquatic life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-10 rounded-[2.5rem] hover:border-aqua/50 transition-all hover:bg-aqua/5 group"
            >
              <div className="mb-8 text-aqua transition-transform group-hover:scale-110">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight">{reason.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
