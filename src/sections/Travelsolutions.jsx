import React from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Briefcase,
  PlaneTakeoff,
  Map,
  Sparkles,
  School,
  TrendingUp,
  Compass
} from 'lucide-react';

const solutions = [
  {
    title: 'Weekend Tours',
    desc: 'Specially designed short trip schedules to Lonavala, Mahabaleshwar, Konkan, and Shirdi.',
    icon: <CalendarDays className="w-6 h-6" />
  },
  {
    title: 'Corporate Travel',
    desc: 'Professional executive transfers, employee shuttle services, and meeting logistics.',
    icon: <Briefcase className="w-6 h-6" />
  },
  {
    title: 'Airport Transfers',
    desc: 'Guaranteed on-time drops and pickups from Mumbai (BOM) & Pune (PNQ) airports.',
    icon: <PlaneTakeoff className="w-6 h-6" />
  },
  {
    title: 'Pilgrimage Tours',
    desc: 'Custom packages for Ashtavinayak, Shirdi, Jyotirlinga, and Pandharpur temples.',
    icon: <Map className="w-6 h-6" />
  },
  {
    title: 'Wedding Logistics',
    desc: 'Chauffeur-driven luxury cars and high-capacity coaches for guest transport.',
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: 'School Trips',
    desc: 'Safe, security-vetted buses for picnics, educational tours, and daily routes.',
    icon: <School className="w-6 h-6" />
  },
  {
    title: 'Monsoon Treks',
    desc: 'Weekend transport to popular trek start points like Harishchandragad and Rajmachi.',
    icon: <Compass className="w-6 h-6" />
  },
  {
    title: 'One-Way Drops',
    desc: 'Convenient single-way drops between major cities without paying return fares.',
    icon: <TrendingUp className="w-6 h-6" />
  }
];

export default function Travelsolutions() {
  return (
    <section id="corporate" className="py-20 max-w-[1280px] mx-auto px-6 scroll-mt-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Our Services</span>
        <h2 className="text-3xl md:text-4xl font-bold font-headings text-[#241915] mt-2 mb-4">
          Travel Solutions We Offer
        </h2>
        <p className="text-base text-[#53634F]">
          Custom transport services designed with convenience, safety, and comfort in mind for every customer.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        transition={{ staggerChildren: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {solutions.map((sol, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="bg-white p-6 rounded-2xl border border-[#e2d0c8]/50 shadow-sm hover:border-[#8D4F0B] hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-[#8D4F0B]/10 text-[#8D4F0B] flex items-center justify-center mb-4">
              {sol.icon}
            </div>
            <h3 className="text-lg font-bold font-headings text-[#241915] mb-2">{sol.title}</h3>
            <p className="text-xs text-[#53634F] leading-relaxed font-light">{sol.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
