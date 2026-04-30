'use client';

import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-red-700/5 to-amber-500/5">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2670&auto=format&fit=crop"
          alt="Restaurant Interior"
          fill
          className="object-cover opacity-10"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 mix-blend-multiply" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-stone-900 border-r border-amber-500/0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded text-[10px] font-bold tracking-wider mb-6 bg-red-700 text-white uppercase">
            EXPERIENCE THE TASTE OF JOY
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-[64px] font-serif font-bold tracking-tight mb-6 leading-[1.1] text-red-700">
            Welcome to <br />
            <span className="text-amber-500">UTSAV</span> Family Restaurant
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-4 text-lg md:text-xl text-stone-600 max-w-2xl mx-auto leading-[1.6] border-l-4 border-amber-500 pl-5 text-left md:text-center md:border-l-0 md:border-t-4 md:pt-4 md:pl-0"
        >
          Delicious food, warm hospitality, and a perfect place for family dining in Jamui.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-[15px] justify-center"
        >
          <a
            href="#menu"
            className="group flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-red-700 rounded-[4px] font-bold uppercase text-[12px] transition-all duration-300 hover:bg-amber-400 active:scale-95"
          >
            View Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="tel:+917488426158"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-transparent text-red-700 border-2 border-red-700 rounded-[4px] font-bold uppercase text-[12px] hover:bg-red-700 hover:text-amber-500 transition-all duration-300 active:scale-95"
          >
            <Phone className="w-4 h-4" />
            +91 7488426158
          </a>
        </motion.div>
      </div>
    </section>
  );
}
