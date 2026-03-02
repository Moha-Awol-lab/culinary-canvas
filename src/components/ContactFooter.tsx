import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactFooter() {
  return (
    <footer className="bg-amber-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-8 group">
              <div className="bg-orange-600 p-2 rounded-lg">
                <UtensilsCrossed className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                SAVOR<span className="text-orange-600">IA</span>
              </span>
            </a>
            <p className="text-amber-100/60 leading-relaxed mb-8">
              Experience culinary excellence in the heart of the city. We pride ourselves on creating memorable dining moments through passion and precision.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-orange-500">Quick Links</h4>
            <ul className="space-y-4 text-amber-100/60">
              <li><a href="#menu" className="hover:text-white transition-colors">Our Menu</a></li>
              <li><a href="#offers" className="hover:text-white transition-colors">Special Offers</a></li>
              <li><a href="#chefs" className="hover:text-white transition-colors">Meet the Chefs</a></li>
              <li><a href="#events" className="hover:text-white transition-colors">Event Booking</a></li>
              <li><a href="#reservations" className="hover:text-white transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-orange-500">Contact Us</h4>
            <ul className="space-y-6 text-amber-100/60">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
                <span>123 Culinary Lane, Food District, City 10023</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <span>hello@savoria.com</span>
              </li>
              <li className="flex gap-4">
                <Clock className="w-5 h-5 text-orange-500 shrink-0" />
                <div>
                  <p>Tue - Sun: 5 PM - 11 PM</p>
                  <p>Mon: Closed</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-orange-500">Find Us</h4>
            <div className="rounded-2xl overflow-hidden h-[200px] relative grayscale hover:grayscale-0 transition-all duration-500 shadow-xl border border-white/10">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x5117f7061393504a!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1625585641231!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
            </div>
            <Button variant="outline" className="w-full mt-4 border-white/20 text-white hover:bg-white/10">
              Get Directions
            </Button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-amber-100/40">
          <p>© 2024 Savoria Fine Dining. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}