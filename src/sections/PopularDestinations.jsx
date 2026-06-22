import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const destinations = [
  {
    id: 1,
    title: 'Lonavala Retreat',
    duration: '1 Night / 2 Days',
    capacity: 'Up to 7 People',
    price: '₹18,000',
    image: '/images/maharashtra_landscape.png',
    desc: 'Escape the hustle of city life. Explore Tiger Point, Bhushi Dam, and the ancient Karla Caves with private chauffeur service.',
    badge: 'Popular'
  },
  {
    id: 2,
    title: 'Mahabaleshwar Tour',
    duration: '2 Nights / 3 Days',
    capacity: 'Up to 14 People',
    price: '₹24,500',
    image: '/images/mahabaleshwar_tour.png',
    desc: 'Visit strawberry farms, enjoy scenic views from Arthur\'s Seat, relax at Venna Lake, and tour Panchgani\'s Table Land.',
    badge: 'Top Rated'
  },
  {
    id: 3,
    title: 'Konkan Weekend Trip',
    duration: '2 Nights / 3 Days',
    capacity: 'Up to 26 People',
    price: '₹32,000',
    image: '/images/konkan_beach.png',
    desc: 'Explore clean sandy beaches of Alibaug or Harihareshwar, visit historic sea forts, and relish authentic Konkani cuisine.',
    badge: 'Beach Getaway'
  }
];

export function DestinationCard({ dest }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
      }}
      className="bg-white rounded-2xl overflow-hidden border border-[#e2d0c8]/60 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
    >
      <div className="h-[220px] relative overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={dest.image}
          alt={dest.title}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-4 left-4 bg-[#8D4F0B] text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-sm">
          {dest.badge}
        </span>
      </div>
      
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-4 text-xs text-[#53634F] mb-3">
            <span className="flex items-center"><Calendar size={12} className="mr-1" /> {dest.duration}</span>
            <span className="flex items-center"><Users size={12} className="mr-1" /> {dest.capacity}</span>
          </div>
          <h3 className="text-xl font-bold font-headings text-[#241915] mb-2">{dest.title}</h3>
          <p className="text-sm text-[#241915]/80 mb-6 font-light leading-relaxed">{dest.desc}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#e2d0c8]/40">
          <div>
            <span className="block text-[10px] text-[#53634F] font-bold uppercase tracking-wider">Starting From</span>
            <span className="text-lg font-bold text-[#8D4F0B]">{dest.price} <span className="text-xs text-[#241915]/60 font-light">/ Group</span></span>
          </div>
          <Link
            to="/contact"
            className="bg-[#D68A45] hover:bg-[#8D4F0B] text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-colors duration-300"
          >
            <span>Book Now</span>
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function PopularDestinations() {
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Our Offers</span>
        <h2 className="text-3xl md:text-4xl font-bold font-headings text-[#241915] mt-2 mb-4">
          Popular Destinations
        </h2>
        <p className="text-base text-[#53634F]">
          Curated weekend getaways and scenic tours across Maharashtra, designed for maximum comfort and relaxation.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        transition={{ staggerChildren: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {destinations.map((dest) => (
          <DestinationCard key={dest.id} dest={dest} />
        ))}
      </motion.div>
    </section>
  );
}
