import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Timer, ArrowRight } from 'lucide-react';

const offers = [
  {
    id: 1,
    title: "Artisan Pizza Night",
    description: "Every Tuesday, enjoy 20% off all wood-fired pizzas and a complimentary craft beer.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/offer-pizza-6abb4c71-1772478220215.webp",
    badge: "Limited Time",
    time: "Tuesdays 6PM - 10PM"
  },
  {
    id: 2,
    title: "Sushi Omakase Special",
    description: "Experience our 12-course chef's choice menu with premium sake pairing at a special price.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/offer-sushi-224d3d07-1772478220149.webp",
    badge: "Chef's Choice",
    time: "Weekends Only"
  }
];

export function SpecialOffers() {
  return (
    <section id="offers" className="py-24 bg-orange-50/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-amber-900 font-medium mb-3 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-orange-500"></span>
              Special Offers
            </h2>
            <h3 className="text-4xl font-bold text-slate-900">Weekly Culinary Delights</h3>
          </div>
          <button className="text-orange-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View All Events <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group relative overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="relative h-[300px] overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {offer.badge}
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center gap-2 text-orange-400 mb-3">
                    <Timer className="w-4 h-4" />
                    <span className="text-sm font-medium">{offer.time}</span>
                  </div>
                  <h4 className="text-2xl font-bold mb-3">{offer.title}</h4>
                  <p className="text-gray-200 line-clamp-2">{offer.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}