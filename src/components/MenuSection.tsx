import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChefHat, Info, Leaf, Wheat } from 'lucide-react';

type Dietary = 'vegan' | 'gluten-free' | 'spicy';
type Category = 'Appetizers' | 'Main Course' | 'Desserts' | 'Wine & Cocktails';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: Category;
  dietary?: Dietary[];
  image: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Truffle Arancini",
    description: "Crispy risotto balls with black truffle, mozzarella, and herb aioli.",
    price: "$16",
    category: "Appetizers",
    dietary: ["gluten-free"],
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Roasted Beet Salad",
    description: "Whipped goat cheese, candied walnuts, balsamic glaze, and baby arugula.",
    price: "$14",
    category: "Appetizers",
    dietary: ["vegan"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Prime Ribeye Steak",
    description: "28-day dry-aged beef, roasted garlic mash, and peppercorn sauce.",
    price: "$48",
    category: "Main Course",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/hero-steak-2f38572d-1772478220770.webp"
  },
  {
    id: 4,
    name: "Wild Mushroom Risotto",
    description: "Carnaroli rice, seasonal mushrooms, parmesan crisp, and truffle oil.",
    price: "$28",
    category: "Main Course",
    dietary: ["vegan"],
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 5,
    name: "Deconstructed Tiramisu",
    description: "Mascarpone cream, espresso-soaked ladyfingers, and dark chocolate shavings.",
    price: "$12",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    name: "Signature Old Fashioned",
    description: "Small batch bourbon, bitters, orange zest, and luxury maraschino cherry.",
    price: "$15",
    category: "Wine & Cocktails",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400"
  }
];

const categories: Category[] = ["Appetizers", "Main Course", "Desserts", "Wine & Cocktails"];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("Appetizers");
  const [filter, setFilter] = useState<Dietary | 'all'>('all');

  const filteredItems = menuItems.filter(item => {
    const categoryMatch = item.category === activeCategory;
    const dietaryMatch = filter === 'all' || item.dietary?.includes(filter);
    return categoryMatch && dietaryMatch;
  });

  return (
    <section id="menu" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-semibold mb-2 tracking-widest uppercase">Gastronomic Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Discover Our Menu</h3>
          <p className="text-gray-500 max-w-2xl mx-auto italic">
            "Taste is the sense that allows us to explore the world without leaving our table."
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-8 mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 border-2 ${
                  activeCategory === cat
                    ? 'bg-orange-600 border-orange-600 text-white shadow-lg'
                    : 'border-amber-100 text-amber-900 hover:border-orange-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex justify-center items-center gap-6">
            <span className="text-sm font-semibold text-amber-900/60 uppercase tracking-wider flex items-center gap-2">
              <Info className="w-4 h-4" /> Filters:
            </span>
            <div className="flex gap-4">
              <button
                onClick={() => setFilter(filter === 'vegan' ? 'all' : 'vegan')}
                className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm transition-all ${filter === 'vegan' ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:text-green-600'}`}
              >
                <Leaf className="w-4 h-4" /> Vegan
              </button>
              <button
                onClick={() => setFilter(filter === 'gluten-free' ? 'all' : 'gluten-free')}
                className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm transition-all ${filter === 'gluten-free' ? 'bg-amber-100 text-amber-700' : 'text-gray-400 hover:text-amber-600'}`}
              >
                <Wheat className="w-4 h-4" /> Gluten-Free
              </button>
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col h-full"
              >
                <div className="relative h-64 mb-6 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {item.dietary?.includes('vegan') && (
                      <div className="bg-green-500/90 backdrop-blur-md p-2 rounded-full text-white shadow-md">
                        <Leaf className="w-4 h-4" />
                      </div>
                    )}
                    {item.dietary?.includes('gluten-free') && (
                      <div className="bg-amber-500/90 backdrop-blur-md p-2 rounded-full text-white shadow-md">
                        <Wheat className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-xl font-bold text-amber-950">{item.name}</h4>
                    <span className="text-orange-600 font-bold text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <Button variant="ghost" size="sm" className="mt-auto self-start text-orange-600 p-0 hover:bg-transparent hover:translate-x-1 transition-transform">
                    Learn More <Info className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <ChefHat className="w-12 h-12 text-amber-200 mx-auto mb-4" />
            <p className="text-amber-900/60 font-medium text-lg">No items match your criteria. Try adjusting the filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}