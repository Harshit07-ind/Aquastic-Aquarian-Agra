import React from 'react';
import { Fish, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="h-20 px-10 flex flex-col md:flex-row items-center justify-between border-t border-white/5 text-[10px] tracking-widest uppercase opacity-40 font-bold">
      <div>© {new Date().getFullYear()} Aquastic Aquarian — Luxury Aquatic Living</div>
      <div className="flex gap-8 mt-4 md:mt-0">
        <a href="#" className="hover:text-aqua transition-colors">Instagram</a>
        <a href="#" className="hover:text-aqua transition-colors">Facebook</a>
        <a href="#" className="hover:text-aqua transition-colors">WhatsApp</a>
      </div>
      <div className="hidden md:block">Delivery Available Nationwide</div>
    </footer>
  );
};
