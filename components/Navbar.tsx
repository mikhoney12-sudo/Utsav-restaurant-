'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, MapPin, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-red-700 border-b-4 border-amber-500 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#" className={`font-serif text-[32px] font-bold tracking-[2px] uppercase ${isScrolled ? 'text-amber-500' : 'text-white'}`}>
              UTSAV
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[14px] font-semibold uppercase tracking-[1px] transition-colors ${
                  isScrolled ? 'text-amber-500 hover:text-stone-50' : 'text-stone-100 hover:text-amber-400'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-4">
              <a
                href="tel:+917488426158"
                className={`flex items-center gap-2 px-6 py-3 rounded-none font-bold uppercase tracking-wider text-[12px] transition-colors border-2 ${
                  isScrolled
                    ? 'bg-transparent text-amber-500 border-amber-500 hover:bg-amber-500 hover:text-red-700'
                    : 'bg-transparent text-white border-white hover:bg-white hover:text-stone-900'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? 'text-amber-500' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-red-700 border-b-4 border-amber-500 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-[14px] font-semibold uppercase tracking-[1px] text-amber-500 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+917488426158"
                className="flex items-center justify-center gap-2 mt-6 px-5 py-3 w-full rounded-none font-bold uppercase text-[12px] tracking-wider bg-transparent text-amber-500 border-2 border-amber-500 hover:bg-amber-500 hover:text-red-700 transition-colors"
              >
                <Phone className="w-4 h-4 inline" />
                Call +91 7488426158
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
