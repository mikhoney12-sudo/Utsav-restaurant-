'use client';

import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Rahul K.",
    review: "Great food and excellent service. Perfect place for family dinner.",
    rating: 5
  },
  {
    name: "Priya M.",
    review: "Best restaurant in Jamui. Delicious food and great hospitality. The Paneer Lababdar was out of this world!",
    rating: 5
  },
  {
    name: "Amit S.",
    review: "The ambiance is very warm and family-friendly. Authentic taste, especially the Mutton Handi. Highly recommended.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-red-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[14px] font-bold tracking-[1px] text-amber-500 uppercase mb-3"
          >
            Testimonials
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[42px] md:text-[52px] font-serif font-bold text-white mb-6"
          >
            What Our Guests Say
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 relative"
            >
              <div className="absolute -top-4 left-8 text-6xl text-amber-400 font-serif opacity-50">"</div>
              <div className="flex gap-1 mb-4 relative z-10">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-stone-200 text-lg font-light leading-relaxed mb-6 italic relative z-10">
                "{review.review}"
              </p>
              <div className="font-medium tracking-wide">
                - {review.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
