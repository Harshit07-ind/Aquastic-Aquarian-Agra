import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Tag, Users, Truck, Sparkles, Fish } from 'lucide-react';
import { IMAGES } from '../constants';

export const About: React.FC = () => {
  const points = [
    { icon: <Fish />, title: "Freshwater Collection", text: "Vibrant and healthy freshwater species." },
    { icon: <Sparkles />, title: "Premium Accessories", text: "High-end tanks, filters, and decor." },
    { icon: <Tag />, title: "Affordable Pricing", text: "Quality products at competitive rates." },
    { icon: <Truck />, title: "Delivery Available", text: "Safe delivery of aquariums and pets." },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-aqua/20 blur-3xl rounded-full" />
            <img 
              src={IMAGES.STORE} 
              alt="Store Interior" 
              className="relative rounded-3xl shadow-2xl border border-white/10 z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl z-20 hidden md:block border-white/10">
              <div className="text-3xl font-bold font-display text-aqua aqua-glow">12+</div>
              <div className="text-xs text-white/30 uppercase tracking-[0.2em] font-bold">Years of Mastery</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Expertise In <span className="text-gradient">Aquascaping</span> & Pet Care
            </h2>
            <p className="text-white/70 leading-relaxed mb-8 text-lg">
              Located near J.D. Hospital, Shaheed Nagar, we are Agra's premier destination for aquarium enthusiasts. 
              Our passionate team helps you create living art in your homes and offices with the finest selection 
              of aquatic life and technology.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {points.map((point, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-aqua/10 flex items-center justify-center text-aqua">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{point.title}</h4>
                    <p className="text-sm text-white/50">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
