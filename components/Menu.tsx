'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { Search } from 'lucide-react';

const categoryImages: Record<string, string[]> = {
  "Veg Starters": [
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=400&fit=crop"
  ],
  "Non-Veg Starters": [
    "https://images.unsplash.com/photo-1610057099443-41bbd9bf0d41?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1599487488170-d11ea9ffe8f2?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=400&fit=crop"
  ],
  "Veg Main Course": [
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1546833999-29c48da01fa7?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?q=80&w=400&fit=crop"
  ],
  "Egg Dishes": [
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1512411984-7a39e7c5b6ff?q=80&w=400&fit=crop"
  ],
  "Chicken Main": [
    "https://images.unsplash.com/photo-1603894584373-5ac82b6ae398?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1626132647523-66f55c34cbce?q=80&w=400&fit=crop"
  ],
  "Mutton Dishes": [
    "https://images.unsplash.com/photo-1626132647523-66f55c34cbce?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1631452180519-c014dfaa7802?q=80&w=400&fit=crop",
    "https://images.unsplash.com/photo-1555126634-8c8945cc4bb8?q=80&w=400&fit=crop"
  ]
};

const assignImage = (index: number, categoryName: string) => {
  const images = categoryImages[categoryName] || categoryImages["Veg Main Course"];
  return images[index % images.length];
};

const rawMenuData = [
  {
    category: "Veg Starters",
    items: [
      { name: "Paneer Tikka", price: "₹312" },
      { name: "Paneer Chilli", price: "₹168" },
      { name: "Mushroom Chilli", price: "₹300", image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?q=80&w=400&fit=crop" },
      { name: "Crispy Baby Corn", price: "₹264" },
      { name: "Veg Manchurian", price: "₹252" },
      { name: "Paneer Manchurian", price: "₹288" },
      { name: "Chilli Potato", price: "₹216" },
      { name: "Paneer 65", price: "₹288" },
      { name: "Paneer Pudina Tikka", price: "Seasonal" },
      { name: "Paneer Seekh Kebab", price: "₹312" },
      { name: "Veg Chilli", price: "₹264" },
      { name: "Cabbage Chilli", price: "₹240" },
    ]
  },
  {
    category: "Non-Veg Starters",
    items: [
      { name: "Chicken Tangdi Kebab", price: "₹336" },
      { name: "Chicken Reshmi Kebab", price: "₹336" },
      { name: "Tandoori Chicken", price: "₹276" },
      { name: "Chicken Tikka", price: "₹336" },
      { name: "Chicken 65", price: "₹300" },
      { name: "Chicken Crispy", price: "₹276" },
      { name: "Chicken Manchurian", price: "₹324" },
      { name: "Garlic Chilli Chicken", price: "₹288" },
      { name: "Chilli Chicken", price: "₹264" },
      { name: "Boneless Chilli Chicken", price: "₹276" },
      { name: "Chicken Lollipop", price: "₹312" },
      { name: "Chicken Seekh Kebab", price: "₹287" },
      { name: "Fish Fry", price: "₹216" },
    ]
  },
  {
    category: "Veg Main Course",
    items: [
      { name: "Paneer Kadhai", price: "₹300" },
      { name: "Mushroom Paneer Butter Masala", price: "₹288" },
      { name: "Mixed Veg", price: "₹264" },
      { name: "Stuffed Tomato", price: "₹288" },
      { name: "Stuffed Capsicum", price: "₹288" },
      { name: "Paneer Malai Kofta", price: "₹288" },
      { name: "Veg Kofta", price: "₹276" },
      { name: "Mushroom Kadhai", price: "₹250" },
      { name: "Mushroom Do Pyaaza", price: "₹300" },
      { name: "Paneer Punjabi", price: "₹299" },
      { name: "Paneer Pasanda", price: "₹312" },
      { name: "Mushroom Lababdar", price: "₹312" },
    ]
  },
  {
    category: "Egg Dishes",
    items: [
      { name: "Egg Do Pyaaza", price: "₹192" },
      { name: "Egg Masala (2 Eggs)", price: "₹204" },
      { name: "Egg Curry (2 Eggs)", price: "₹144" },
    ]
  },
  {
    category: "Chicken Main",
    items: [
      { name: "Chicken Curry", price: "₹163" },
      { name: "Chicken Kadhai", price: "₹420" },
      { name: "Chicken Do Pyaaza", price: "₹420" },
      { name: "Chicken Bhuna", price: "₹420" },
      { name: "Chicken Kali Mirch", price: "₹432" },
      { name: "Chicken Butter Masala", price: "₹181" },
      { name: "Chicken Tikka Butter Masala", price: "₹420" },
      { name: "Tawa Chicken", price: "₹420" },
      { name: "Chicken Masala", price: "₹233" },
      { name: "Chicken Stew", price: "₹326" },
      { name: "Chicken Hariyali", price: "₹444" },
      { name: "Chicken Punjabi", price: "₹326" },
      { name: "Chicken Hyderabadi", price: "₹432" },
      { name: "Murgh Musallam", price: "₹684" },
    ]
  },
  {
    category: "Mutton Dishes",
    items: [
      { name: "Mutton Rogan", price: "₹515" },
      { name: "Mutton Kadhai", price: "₹539" },
      { name: "Mutton Handi", price: "₹539" },
      { name: "Mutton Curry", price: "₹539" },
      { name: "Mutton Kosha", price: "₹539" },
      { name: "Mutton Do Pyaaza", price: "₹539" },
      { name: "Mutton Stew", price: "₹539" },
    ]
  }
];

// Pre-process data to add IDs, parse prices, and assign images
const menuData = rawMenuData.map((cat, catIdx) => ({
  ...cat,
  items: cat.items.map((item, idx) => ({
    ...item,
    id: `${cat.category.replace(/\s+/g, '-').toLowerCase()}-${idx}`,
    parsedPrice: parseInt(item.price.replace(/[^0-9]/g, ''), 10),
    image: (item as any).image || assignImage(idx, cat.category),
  }))
}));

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].category);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter logic
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) {
      return menuData.find((cat) => cat.category === activeCategory)?.items || [];
    }
    
    // If searching, search across ALL categories
    const lowerQuery = searchQuery.toLowerCase();
    return menuData.flatMap(cat => 
      cat.items
        .filter(item => item.name.toLowerCase().includes(lowerQuery))
        .map(item => ({...item, categoryName: cat.category}))
    );
  }, [activeCategory, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <section id="menu" className="py-24 bg-stone-50 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[14px] font-bold tracking-[1px] text-amber-500 uppercase mb-3"
          >
            Discover True Flavors
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[42px] font-serif font-bold text-red-700"
          >
            Our Menu
          </motion.h3>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-10 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-stone-400">
            <Search className="w-5 h-5" />
          </div>
          <input 
            type="text" 
            placeholder="Search for a dish (e.g. Paneer Tikka, Mutton Handi)" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-4 pl-12 pr-4 bg-white border-2 border-stone-200 focus:border-amber-500 focus:outline-none focus:ring-0 text-stone-900 font-medium transition-colors"
          />
        </div>

        {/* Category Selector (hide when searching globally) */}
        {!isSearching && (
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {menuData.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(cat.category)}
                className={`px-6 py-2.5 rounded-[4px] text-[12px] uppercase font-bold transition-all duration-300 border-2 ${
                  activeCategory === cat.category
                    ? 'bg-amber-500 text-red-700 border-amber-500 shadow-md scale-105'
                    : 'bg-transparent text-red-700 border-red-700 hover:bg-red-700 hover:text-amber-500'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        )}

        {/* Menu Items Grid */}
        <div className="max-w-5xl mx-auto min-h-[400px]">
          {isSearching && (
            <div className="mb-6 text-stone-500 font-medium text-center">
              Found {filteredData.length} results for "{searchQuery}"
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={isSearching ? 'search' : activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {!isSearching && (
                <div className="flex justify-between items-center border-b-2 border-amber-500 pb-2 mb-6 text-red-700">
                  <h3 className="font-serif text-[24px] font-bold">{activeCategory}</h3>
                  <span className="text-[10px] bg-red-700 text-white px-2 py-0.5 rounded-full uppercase font-bold">Menu</span>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {filteredData.map((item: any) => (
                  <div key={item.id} className="flex gap-4 p-3 border border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow group">
                    <div className="w-24 h-24 relative shrink-0 overflow-hidden bg-stone-100">
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        {isSearching && (
                          <p className="text-[10px] text-amber-500 font-bold uppercase tracking-wider mb-1">
                            {item.categoryName}
                          </p>
                        )}
                        <h4 className="text-[16px] font-bold text-stone-900 leading-tight">
                          {item.name}
                        </h4>
                      </div>
                      <div className="flex justify-between items-end mt-2">
                        <span className="font-mono text-lg font-bold text-red-700">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredData.length === 0 && (
                <div className="text-center py-12 text-stone-500">
                  <p>No dishes found matching your search.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-stone-500 text-sm font-light italic">
            * Prices are subject to change. Please inform us of any food allergies.
          </p>
        </div>
      </div>
    </section>
  );
}
