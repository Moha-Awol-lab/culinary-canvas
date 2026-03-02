import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SpecialOffers } from '@/components/SpecialOffers';
import { MenuSection } from '@/components/MenuSection';
import { ReservationForm } from '@/components/ReservationForm';
import { ChefShowcase } from '@/components/ChefShowcase';
import { Reviews } from '@/components/Reviews';
import { EventBooking } from '@/components/EventBooking';
import { ContactFooter } from '@/components/ContactFooter';
import { Toaster } from 'sonner';
import './custom.css';

function App() {
  return (
    <div className="min-h-screen bg-[#fffdfa] selection:bg-orange-200 selection:text-orange-900 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Guest Count Banner */}
        <section className="relative z-10 -mt-16 md:-mt-20 mb-16 px-4">
          <div className="container mx-auto">
            <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 md:p-10 border border-amber-100 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h4 className="text-amber-900 font-bold text-2xl mb-2">Ready to taste perfection?</h4>
                <p className="text-gray-500">Book your table now and experience our award-winning menu.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex -space-x-3 overflow-hidden">
                  {[1,2,3,4].map(i => (
                    <img 
                      key={i} 
                      className="inline-block h-12 w-12 rounded-full ring-4 ring-white object-cover" 
                      src={`https://i.pravatar.cc/150?img=${i+20}`} 
                      alt="Recent Guest" 
                    />
                  ))}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 ring-4 ring-white">
                    <span className="text-xs font-bold text-orange-600">+1k</span>
                  </div>
                </div>
                <div className="text-sm font-medium text-amber-900 border-l border-amber-100 pl-6">
                  <span className="text-orange-600 font-bold text-xl block">1,240+ Guests</span>
                  served this month
                </div>
              </div>
            </div>
          </div>
        </section>

        <SpecialOffers />
        <MenuSection />
        <ChefShowcase />
        <Reviews />
        <EventBooking />
        <ReservationForm />
      </main>

      <ContactFooter />
      
      {/* Toast Notifications */}
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  );
}

export default App;