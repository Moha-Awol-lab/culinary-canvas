import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Samantha Reed",
    role: "Food Critic",
    content: "The steak was cooked to absolute perfection, and the service was impeccable. A must-visit for any food enthusiast.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Regular Guest",
    content: "Best sushi in the city, hands down. The Omakase experience is worth every penny and then some.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    name: "Laura Thompson",
    role: "Local Gourmet",
    content: "The ambiance is stunning. Warm, inviting, and elegant. It's our go-to place for all special occasions.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  }
];

export function Reviews() {
  return (
    <section className="py-24 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-semibold mb-2 uppercase tracking-widest">Testimonials</h2>
          <h3 className="text-4xl font-bold text-amber-900 mb-4">What Our Guests Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg relative"
            >
              <div className="absolute -top-4 -right-4 bg-orange-600 p-4 rounded-2xl shadow-xl">
                <Quote className="text-white w-6 h-6 rotate-180" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>

              <p className="text-gray-600 italic leading-relaxed mb-8">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4 border-t border-amber-50 pt-6">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-orange-100"
                />
                <div>
                  <h4 className="font-bold text-amber-900">{review.name}</h4>
                  <p className="text-xs text-orange-600 font-medium">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}