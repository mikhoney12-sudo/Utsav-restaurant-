'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[14px] font-bold tracking-[1px] text-amber-500 uppercase mb-3"
          >
            Visit Us
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[42px] md:text-[52px] font-serif font-bold text-red-700"
          >
            Location & Contact
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-stone-700 bg-stone-50 rounded-3xl overflow-hidden shadow-sm border border-stone-100">
          
          {/* Info Side */}
          <div className="p-10 md:p-16 flex flex-col justify-center space-y-10">
            <div className="flex items-start gap-4">
              <div className="mt-1 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                <MapPin className="w-6 h-6 text-red-700" />
              </div>
              <div>
                <h4 className="text-xl font-bold font-serif text-stone-900 mb-2">Address</h4>
                <p className="text-stone-600 leading-relaxed font-light">
                  Court Road, Jamui<br />
                  Bihar 811307, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                <Phone className="w-6 h-6 text-red-700" />
              </div>
              <div>
                <h4 className="text-xl font-bold font-serif text-stone-900 mb-2">Phone</h4>
                <p className="text-stone-600 leading-relaxed font-light">
                  +91 7488426158
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="mt-1 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                <Clock className="w-6 h-6 text-red-700" />
              </div>
              <div>
                <h4 className="text-xl font-bold font-serif text-stone-900 mb-2">Hours</h4>
                <p className="text-stone-600 leading-relaxed font-light">
                  Mon - Sun: 9:00 AM - 10:00 PM
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:+917488426158"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-red-700 text-white rounded-full font-medium hover:bg-red-800 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href="https://maps.app.goo.gl/nchVyTby5RWfZPga7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-stone-700 border border-stone-200 rounded-full font-medium hover:bg-stone-100 transition-colors"
              >
                <Navigation className="w-5 h-5 text-amber-500" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-[400px] lg:h-auto min-h-[400px] w-full bg-stone-200 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d14436.561570776512!2d86.2166669!3d24.921389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6ce5ea1896a25%3A0xc07cebb841d6368d!2sUTSAV%20Family%20Restaurant!5e0!3m2!1sen!2sin!4v1714545555555!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
