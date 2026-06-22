import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Car, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Hero() {
  const [searchParams, setSearchParams] = useState({
    pickup: '',
    destination: '',
    date: '',
    vehicleType: 'Sedan'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    // Placeholder function for future API integration
    // POST /api/inquiry/quick
    alert(`Quick Inquiry Received!\nPickup: ${searchParams.pickup}\nDestination: ${searchParams.destination}\nDate: ${searchParams.date}\nVehicle: ${searchParams.vehicleType}`);
    e.target.reset();
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/maharashtra_landscape.png"
          alt="Premium Maharashtra Travel Landscape"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#241915]/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#F2E4DE] via-transparent to-transparent"></div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading and copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 text-white space-y-6"
        >
          <span className="inline-flex items-center space-x-2 bg-[#D68A45] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase">
            <ShieldCheck size={14} />
            <span>Trusted Chauffeur Service since 2016</span>
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headings leading-tight">
            Explore Maharashtra in Absolute Luxury
          </h1>
          
          <p className="text-base md:text-lg text-[#F2E4DE]/90 font-light leading-relaxed max-w-xl">
            Premium taxi rentals, comfortable Tempo Travellers, and luxury coaches for corporate retreats, family road trips, and airport transfers. Enjoy hassle-free journeys at transparent rates.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#packages"
              className="bg-[#D68A45] hover:bg-[#8D4F0B] text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 shadow-md flex items-center space-x-2"
            >
              <span>Explore Packages</span>
              <ChevronRight size={16} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-[#241915] text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300"
            >
              WhatsApp Agent
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: Search/Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-[#e2d0c8]/60">
            <h3 className="text-xl font-bold font-headings text-[#8D4F0B] mb-6">
              Book Your Ride
            </h3>

            <form onSubmit={handleSearchSubmit} className="space-y-4">
              {/* Pickup */}
              <div className="space-y-1">
                <label htmlFor="pickup" className="block text-xs font-semibold text-[#53634F]">
                  Pickup Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-[#53634F]" size={16} />
                  <input
                    id="pickup"
                    type="text"
                    name="pickup"
                    required
                    placeholder="e.g. Pune Airport / City"
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-3 py-2.5 border border-[#e2d0c8] rounded-xl text-sm focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Destination */}
              <div className="space-y-1">
                <label htmlFor="destination" className="block text-xs font-semibold text-[#53634F]">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-[#53634F]" size={16} />
                  <input
                    id="destination"
                    type="text"
                    name="destination"
                    required
                    placeholder="e.g. Mahabaleshwar"
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-3 py-2.5 border border-[#e2d0c8] rounded-xl text-sm focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Travel Date */}
              <div className="space-y-1">
                <label htmlFor="date" className="block text-xs font-semibold text-[#53634F]">
                  Travel Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 text-[#53634F]" size={16} />
                  <input
                    id="date"
                    type="date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-3 py-2.5 border border-[#e2d0c8] rounded-xl text-sm focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Vehicle Select */}
              <div className="space-y-1">
                <label htmlFor="vehicleType" className="block text-xs font-semibold text-[#53634F]">
                  Preferred Vehicle
                </label>
                <div className="relative">
                  <Car className="absolute left-3 top-3 text-[#53634F]" size={16} />
                  <select
                    id="vehicleType"
                    name="vehicleType"
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-3 py-2.5 border border-[#e2d0c8] rounded-xl text-sm focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none appearance-none bg-white"
                  >
                    <option value="Sedan">Sedan (4 Seater)</option>
                    <option value="SUV">SUV (6/7 Seater)</option>
                    <option value="Tempo Traveller">Tempo Traveller (14-18 Seater)</option>
                    <option value="Luxury Coach">Luxury Coach (45+ Seater)</option>
                  </select>
                  <span className="absolute right-3 top-3.5 pointer-events-none text-xs text-[#241915]/60">▼</span>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#D68A45] hover:bg-[#8D4F0B] text-white font-bold py-3.5 rounded-xl transition-colors duration-300 shadow-md"
              >
                Inquire Now
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
