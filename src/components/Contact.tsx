import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-white/60 mb-10 text-lg">
              Have questions about setting up your first tank or need a specific fish? 
              Reach out to us today!
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-aqua/10 flex items-center justify-center text-aqua">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-white/50">Near J.D. Hospital, Shaheed Nagar, Tajganj, Agra, Uttar Pradesh 282001</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-aqua/10 flex items-center justify-center text-aqua">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-white/50">07409425070</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-aqua/10 flex items-center justify-center text-aqua">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                  <p className="text-white/50">Open Daily • Closes 9 PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 w-full h-64 rounded-3xl overflow-hidden glass border border-white/10 group">
              <div className="w-full h-full bg-aqua/5 flex items-center justify-center relative">
                <MapPin className="text-aqua/40 w-12 h-12 group-hover:scale-125 transition-transform" />
                <span className="absolute bottom-4 text-white/40 text-sm">Agra, Tajganj - Near J.D. Hospital</span>
                {/* Real map would be an iframe here */}
                <iframe 
                  title="Store Location"
                  className="w-full h-full grayscale invert opacity-50 contrast-125 brightness-75 absolute inset-0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.0!2d78.02!3d27.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDEwJzQ4LjAiTiA3OMKwMDEnMTIuMCJF!5e0!3m2!1sen!2sin!4v1651234567890!5m2!1sen!2sin" 
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-14 bg-white/5 border-white/5"
          >
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-3 text-aqua">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border-b border-white/10 p-2 focus:outline-none focus:border-aqua transition-colors text-sm"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold mb-3 text-aqua">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full bg-white/5 border-b border-white/10 p-2 focus:outline-none focus:border-aqua transition-colors text-sm"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold mb-3 text-aqua">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border-b border-white/10 p-2 focus:outline-none focus:border-aqua transition-colors resize-none text-sm"
                  placeholder="How can we help you?"
                />
              </div>
              <button className="w-full btn-glow text-deep-blue font-bold py-5 rounded-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest">
                <Send size={18} />
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
