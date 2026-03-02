import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, Users, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function EventBooking() {
  const [email, setEmail] = useState('');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Inquiry Sent!", {
      description: "Our events team will send you a brochure and pricing within 24 hours.",
    });
    setEmail('');
  };

  return (
    <section id="events" className="py-24 relative bg-slate-900 text-white overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/619d4487-c021-4948-8f21-d3ac49938b97/event-space-45422ac7-1772478219766.webp"
          alt="Event Space"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-orange-500 font-semibold mb-3 tracking-widest uppercase flex items-center gap-2">
              <PartyPopper className="w-5 h-5" /> Private Events
            </h2>
            <h3 className="text-5xl font-bold mb-6">Celebrate Your Milestones</h3>
            <p className="text-gray-300 text-lg mb-8 max-w-xl leading-relaxed">
              From intimate weddings and milestone birthdays to corporate galas and private dinner parties, our versatile spaces and dedicated team turn every event into an unforgettable celebration.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                { icon: Users, text: "Capacity for up to 120 guests" },
                { icon: Calendar, text: "Customized menus and themes" },
                { icon: ArrowRight, text: "Full AV equipment and planning support" }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-gray-200">
                  <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl"
          >
            <h4 className="text-2xl font-bold mb-4">Request Event Brochure</h4>
            <p className="text-gray-300 mb-8">Enter your email and we'll send you our current event packages and pricing.</p>
            
            <form onSubmit={handleInquiry} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Email Address</label>
                <Input
                  required
                  type="email"
                  className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 h-12"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg">
                Send My Brochure
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}