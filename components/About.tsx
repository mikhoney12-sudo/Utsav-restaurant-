'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-[14px] font-bold tracking-[1px] text-amber-500 uppercase mb-3">About Us</h2>
            <h3 className="text-[42px] md:text-[52px] font-serif font-bold text-red-700 mb-6 leading-tight">
              A Taste of Home, <br className="hidden md:block"/> Away from Home
            </h3>
            
            <div className="space-y-6 text-lg tracking-wide text-stone-600 font-light leading-relaxed">
              <p>
                UTSAV Family Restaurant offers a warm and welcoming environment perfect for family dining. We believe that great meals are memories in the making.
              </p>
              <p>
                We serve freshly prepared delicious dishes made with high-quality ingredients, carefully sourced to bring you authentic flavors and unforgettable taste.
              </p>
              <p>
                Our comfortable seating, friendly service, and wide variety of food make us a favorite dining destination in Jamui. Whether you're celebrating a special occasion or just enjoying a casual meal with loved ones, UTSAV is the place to be.
              </p>
            </div>
            
            <div className="mt-10 pt-10 border-t border-stone-200 flex items-center gap-6">
              <div>
                <p className="text-3xl font-serif font-bold text-amber-500">5+</p>
                <p className="text-sm font-medium text-stone-500 uppercase tracking-wider mt-1">Years of Joy</p>
              </div>
              <div className="w-px h-12 bg-stone-200"></div>
              <div>
                <p className="text-3xl font-serif font-bold text-amber-500">10k+</p>
                <p className="text-sm font-medium text-stone-500 uppercase tracking-wider mt-1">Happy Guests</p>
              </div>
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 grid grid-cols-2 gap-4 relative"
          >
            <div className="space-y-4 pt-12">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl">
                <Image 
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop"
                  alt="Restaurant Ambiance"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                <Image 
                  src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1000&auto=format&fit=crop"
                  alt="Delicious Indian Food"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                <Image 
                  src="https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=1000&auto=format&fit=crop"
                  alt="Cooking with passion"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-xl">
                <Image 
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000&auto=format&fit=crop"
                  alt="Dining Table"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
