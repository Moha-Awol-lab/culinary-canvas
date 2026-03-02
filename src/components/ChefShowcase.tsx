import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Award } from 'lucide-react';

const chefs = [
  {
    id: 1,
    name: "Marco Romano",
    role: "Executive Chef",
    bio: "With over 20 years of experience in Michelin-starred kitchens, Marco brings a passion for Italian coastal cuisine.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/chef-1-aba399ad-1772478220802.webp",
    awards: ["James Beard Nominee", "Iron Chef Winner"]
  },
  {
    id: 2,
    name: "Elena Dubois",
    role: "Pastry Chef",
    bio: "Elena's desserts are legendary for their architectural beauty and complex flavor profiles, trained in Paris.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/chef-2-33566c56-1772478219965.webp",
    awards: ["Global Pastry Cup 2022", "Innovation Award"]
  }
];

export function ChefShowcase() {
  return (
    <section id="chefs" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-semibold mb-2 uppercase tracking-widest">The Masters</h2>
          <h3 className="text-4xl font-bold text-amber-900">Meet Our Culinary Artists</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {chefs.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-xl">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 left-6 right-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex gap-4 justify-center">
                    <button className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-orange-600 transition-colors">
                      <Instagram className="w-5 h-5 text-white" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-orange-600 transition-colors">
                      <Twitter className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <h4 className="text-2xl font-bold text-amber-900">{chef.name}</h4>
                </div>
                <p className="text-orange-600 font-medium mb-4">{chef.role}</p>
                <p className="text-gray-500 mb-6 leading-relaxed px-4">{chef.bio}</p>
                
                <div className="flex flex-wrap justify-center gap-2">
                  {chef.awards.map((award, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold border border-amber-100">
                      <Award className="w-3 h-3" /> {award}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}