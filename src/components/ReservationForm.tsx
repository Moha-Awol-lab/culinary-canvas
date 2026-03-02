import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, Mail, Phone, User, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

export function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequest: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Reservation Request Sent!", {
      description: `We'll contact you shortly to confirm your table for ${formData.guests} people.`,
    });
  };

  return (
    <section id="reservations" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-amber-900 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="text-orange-500 font-semibold mb-3 tracking-widest uppercase">Reservations</h2>
            <h3 className="text-5xl font-bold mb-6">Secure Your Experience</h3>
            <p className="text-amber-100/70 text-lg mb-8 leading-relaxed">
              Whether it's a romantic dinner for two, a business meeting, or a family celebration, we ensure every detail is perfect. Reservations are recommended, especially for weekends.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, title: "Booking Hotline", value: "+1 (555) 123-4567" },
                { icon: Mail, title: "Email Inquiry", value: "reservations@savoria.com" },
                { icon: Clock, title: "Opening Hours", value: "Tue - Sun: 5:00 PM - 11:00 PM" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-orange-600/20 border border-orange-600/30 flex items-center justify-center transition-colors group-hover:bg-orange-600">
                    <item.icon className="w-6 h-6 text-orange-500 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-amber-100/60 text-sm font-medium">{item.title}</h4>
                    <p className="text-xl font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white p-8 md:p-10 shadow-2xl border-none">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                      <User className="w-4 h-4" /> Full Name
                    </label>
                    <Input
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                      <Phone className="w-4 h-4" /> Phone Number
                    </label>
                    <Input
                      required
                      type="tel"
                      placeholder="+1 (234) 567-890"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Date
                    </label>
                    <Input
                      required
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Time
                    </label>
                    <Input
                      required
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                    <Users className="w-4 h-4" /> Number of Guests
                  </label>
                  <select
                    className="flex h-10 w-full rounded-md border border-amber-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                    <option value="9+">9+ Guests (Large Party)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-amber-900">Special Requests</label>
                  <textarea
                    className="flex min-h-[100px] w-full rounded-md border border-amber-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Dietary requirements, celebrations, etc."
                    value={formData.specialRequest}
                    onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full py-6 text-lg">
                  Confirm Reservation
                </Button>
                <p className="text-center text-xs text-gray-400 mt-4">
                  By clicking "Confirm Reservation", you agree to our booking policy.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}