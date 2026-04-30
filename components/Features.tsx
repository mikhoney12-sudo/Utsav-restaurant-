'use client';

import { motion } from 'motion/react';
import { Leaf, HeartHandshake, IndianRupee, Clock, Utensils } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Utensils className="w-8 h-8 text-amber-500" />,
      title: "Fresh & Hygienic",
      description: "We maintain strict hygiene standards and use only fresh, locally sourced ingredients."
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-red-700" />,
      title: "Family-Friendly",
      description: "A warm, comfortable atmosphere designed perfectly for family gatherings and celebrations."
    },
    {
      icon: <IndianRupee className="w-8 h-8 text-amber-500" />,
      title: "Affordable Prices",
      description: "Premium dining experience and generous portions that offer great value for money."
    },
    {
      icon: <Clock className="w-8 h-8 text-red-700" />,
      title: "Fast Service",
      description: "Quick and attentive service ensuring your food arrives hot and fresh to your table."
    },
    {
      icon: <Leaf className="w-8 h-8 text-amber-500" />,
      title: "Authentic Taste",
      description: "Traditional recipes and expert chefs bring you the true flavors of rich Indian cuisine."
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[14px] font-bold tracking-[1px] text-amber-500 uppercase mb-3"
          >
            Why Choose Us
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[42px] md:text-[52px] font-serif font-bold text-red-700"
          >
            The UTSAV Experience
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-stone-50 rounded-2xl p-8 border border-stone-100 shadow-sm hover:shadow-md transition-shadow ${index === 4 ? 'lg:col-start-2' : ''}`}
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold font-serif text-stone-900 mb-3">{feature.title}</h4>
              <p className="text-stone-600 leading-relaxed font-light">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
