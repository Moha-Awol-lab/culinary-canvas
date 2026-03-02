import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/hero-steak-2f38572d-1772478220770.webp"
          alt="Gourmet Food"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1 rounded-full bg-orange-600/20 backdrop-blur-md border border-orange-600/30 text-orange-400 font-medium mb-6"
          >
            Award Winning Gastronomy
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          >
            Experience the <br />
            <span className="text-orange-500">Art of Fine Dining</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed"
          >
            Where culinary passion meets exceptional ingredients. Join us for an unforgettable journey of flavors crafted by world-class chefs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="group">
              Reserve a Table
              <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Play className="w-4 h-4 fill-white" />
              </div>
              Watch Our Story
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Stats/Floating items */}
      <div className="absolute bottom-12 right-12 hidden lg:flex gap-12 text-white">
        <div className="flex flex-col">
          <span className="text-3xl font-bold text-orange-500">4.9/5</span>
          <span className="text-sm text-gray-400">Google Rating</span>
        </div>
        <div className="flex flex-col">
          <span className="text-3xl font-bold text-orange-500">12+</span>
          <span className="text-sm text-gray-400">Years of Service</span>
        </div>
        <div className="flex flex-col">
          <span className="text-3xl font-bold text-orange-500">100%</span>
          <span className="text-sm text-gray-400">Fresh Ingredients</span>
        </div>
      </div>
    </section>
  );
}