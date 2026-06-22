import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTA from '../sections/CTA';
import { DestinationCard } from '../sections/PopularDestinations';
import { Compass, Calendar, Users, ChevronRight, Tag } from 'lucide-react';

const allPackages = [
  {
    id: 1,
    title: 'Lonavala Weekend Getaway',
    category: 'Weekend',
    duration: '1 Night / 2 Days',
    capacity: 'Up to 7 People',
    price: '₹18,000',
    image: '/images/maharashtra_landscape.png',
    desc: 'Explore Tiger Point, Bhushi Dam, and Karla Caves with a private chauffeur.',
    badge: 'Best Seller'
  },
  {
    id: 2,
    title: 'Mahabaleshwar & Panchgani',
    category: 'Weekend',
    duration: '2 Nights / 3 Days',
    capacity: 'Up to 14 People',
    price: '₹24,500',
    image: '/images/mahabaleshwar_tour.png',
    desc: 'Visit strawberry farms, Mapro garden, Arthur Seat, and Venna Lake.',
    badge: 'Popular'
  },
  {
    id: 3,
    title: 'Alibaug Clean Beach Tour',
    category: 'Beach',
    duration: '2 Nights / 3 Days',
    capacity: 'Up to 26 People',
    price: '₹32,000',
    image: '/images/konkan_beach.png',
    desc: 'Unwind at Alibaug beach and explore historic Kolaba sea fort.',
    badge: 'Beach Getaway'
  },
  {
    id: 4,
    title: 'Shirdi Sai Baba Devotion',
    category: 'Pilgrimage',
    duration: '1 Night / 2 Days',
    capacity: 'Up to 14 People',
    price: '₹15,000',
    image: '/images/maharashtra_landscape.png',
    desc: 'Hassle-free spiritual tour to Shirdi Sai temple and Shani Shingnapur.',
    badge: 'Spiritual'
  },
  {
    id: 5,
    title: 'Ashtavinayak Darshan',
    category: 'Pilgrimage',
    duration: '2 Nights / 3 Days',
    capacity: 'Up to 17 People',
    price: '₹28,000',
    image: '/images/renuka_fleet.png',
    desc: 'Complete pilgrimage covering the 8 historic Ganesh temples in Maharashtra.',
    badge: 'Traditional'
  },
  {
    id: 6,
    title: 'Harihareshwar Coastal Retreat',
    category: 'Beach',
    duration: '2 Nights / 3 Days',
    capacity: 'Up to 7 People',
    price: '₹22,000',
    image: '/images/konkan_beach.png',
    desc: 'Tranquil beaches, scenic coastal roads, and divine temple blessings.',
    badge: 'Relaxing'
  }
];

const categories = ['All', 'Weekend', 'Beach', 'Pilgrimage'];

export default function Packages() {
  const [selectedCat, setSelectedCat] = useState('All');
  
  // Future API call placeholder
  const fetchPackages = async () => {};

  const filteredPackages = selectedCat === 'All'
    ? allPackages
    : allPackages.filter(p => p.category === selectedCat);

  return (
    <div className="min-h-screen bg-[#F2E4DE] text-[#241915]">
      <Navbar />

      {/* Packages Hero */}
      <section className="relative pt-36 pb-20 bg-[#241915] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/renuka_fleet.png"
            alt="Renuka Tours Premium Fleet"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#D68A45] font-bold text-xs uppercase tracking-widest">Our Catalogue</span>
            <h1 className="text-4xl md:text-5xl font-bold font-headings mt-2">Tour Packages</h1>
            <p className="text-sm md:text-base text-[#F2E4DE]/80 font-light max-w-xl mx-auto mt-4">
              Explore our curated travel solutions designed to provide ultimate passenger comfort across Maharashtra's finest sites.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-12 max-w-[1280px] mx-auto px-6 text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCat(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                selectedCat === cat
                  ? 'bg-[#8D4F0B] text-white shadow-md'
                  : 'bg-white text-[#241915] border border-[#e2d0c8]/60 hover:bg-[#eddcd5]'
              }`}
            >
              {cat} Packages
            </motion.button>
          ))}
        </div>
      </section>

      {/* Packages Grid */}
      <section className="pb-20 max-w-[1280px] mx-auto px-6">
        <motion.div
          key={selectedCat}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {filteredPackages.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-white rounded-2xl overflow-hidden border border-[#e2d0c8]/60 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
            >
              <div className="h-[200px] relative overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-[#8D4F0B] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {pkg.badge}
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-4 text-[11px] text-[#53634F] mb-3">
                    <span className="flex items-center"><Calendar size={12} className="mr-1" /> {pkg.duration}</span>
                    <span className="flex items-center"><Users size={12} className="mr-1" /> {pkg.capacity}</span>
                  </div>
                  <h3 className="text-lg font-bold font-headings text-[#241915] mb-2">{pkg.title}</h3>
                  <p className="text-xs text-[#241915]/80 mb-6 font-light leading-relaxed">{pkg.desc}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#e2d0c8]/40">
                  <div>
                    <span className="block text-[10px] text-[#53634F] font-bold uppercase tracking-wider">Price</span>
                    <span className="text-base font-bold text-[#8D4F0B]">{pkg.price}</span>
                  </div>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="/contact"
                    className="bg-[#D68A45] hover:bg-[#8D4F0B] text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-colors duration-300"
                  >
                    <span>Book Now</span>
                    <ChevronRight size={12} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}
