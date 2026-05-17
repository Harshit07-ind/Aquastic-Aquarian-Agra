import React, { useState, useEffect } from 'react';
import { Menu, X, Fish, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Categories', href: '#categories' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-10 h-20 flex items-center justify-between',
        scrolled ? 'glass-card rounded-none border-t-0 border-x-0 bg-deep-blue/80' : 'bg-transparent border-b border-white/5'
      )}
    >
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-aqua rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-deep-blue rounded-full"></div>
          </div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase aqua-glow">
            AQUASTIC <span className="text-aqua">AQUARIAN</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-70 hover:opacity-100 hover:text-aqua transition-all"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:07409425070"
            className="px-6 py-2 rounded-full border border-aqua/50 text-aqua text-[11px] font-bold tracking-widest uppercase hover:bg-aqua/10 transition-all"
          >
            07409425070
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-dark py-6 flex flex-col items-center gap-6 md:hidden border-t border-white/10"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium hover:text-aqua transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:07409425070"
              className="flex items-center gap-2 bg-aqua text-deep-blue px-6 py-3 rounded-full font-bold"
            >
              <Phone size={20} />
              Call Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
