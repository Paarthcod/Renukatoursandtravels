import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Shield, Tv, Wind } from 'lucide-react';

const vehicleCategories = [
  {
    name: 'Premium SUVs',
    capacity: '6-7 Seater',
    svgColor: '#d2d2d2',
    desc: 'Perfect for small family getaways, business travel, and weekend hill-station retreats in utmost comfort and style.',
    specs: ['AC Equipped', 'Dual Airbags', 'GPS Tracking', 'Extra Legroom']
  },
  {
    name: 'Tempo Travellers',
    capacity: '14-18 Seater',
    svgColor: '#f8f8f8',
    desc: 'Ideal choice for medium groups, wedding entourage commute, family functions, and corporate outings.',
    specs: ['Roof Blowers AC', 'Pushback Seats', 'Music + Screen', 'Rear luggage box']
  },
  {
    name: 'Luxury Coaches',
    capacity: '26-49 Seater',
    svgColor: '#faf6f0',
    desc: 'Top-tier luxury buses for large groups, educational school tours, industrial visits, and event guest logistics.',
    specs: ['Climate Control AC', 'Cargo Compartment', 'PA Mic System', 'Air Suspension']
  }
];

export default function Cartype() {
  return (
    <section id="fleet" className="py-20 bg-[#eddcd5]/30 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Our Fleet</span>
          <h2 className="text-3xl md:text-4xl font-bold font-headings text-[#241915] mt-2 mb-4">
            Vehicle Categories
          </h2>
          <p className="text-base text-[#53634F]">
            Choose from our well-maintained luxury fleet that matches your group size and style requirements.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          transition={{ staggerChildren: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {vehicleCategories.map((vehicle, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-white rounded-2xl overflow-hidden border border-[#e2d0c8]/60 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                {/* SVG Vehicle Mockup */}
                <div className="bg-[#eddcd5]/30 h-[160px] flex items-center justify-center p-6 border-b border-[#e2d0c8]/30 relative">
                  <svg className="w-full max-h-[100px]" viewBox="0 0 100 45" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10,25 Q15,10 40,8 L60,8 Q85,10 90,25 L92,30 Q92,34 85,34 L15,34 Q8,34 8,30 Z" fill={vehicle.svgColor} stroke="#a0a0a0" strokeWidth="1.5"/>
                    <circle cx="22" cy="34" r="8" fill="#1f1a17"/>
                    <circle cx="22" cy="34" r="4" fill="#faf6f0"/>
                    <circle cx="78" cy="34" r="8" fill="#1f1a17"/>
                    <circle cx="78" cy="34" r="4" fill="#faf6f0"/>
                  </svg>
                  <span className="absolute bottom-4 right-4 bg-[#8D4F0B] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {vehicle.capacity}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold font-headings text-[#241915] mb-3">{vehicle.name}</h3>
                  <p className="text-sm text-[#241915]/80 mb-6 font-light leading-relaxed">{vehicle.desc}</p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {vehicle.specs.map((spec, specIdx) => (
                      <div key={specIdx} className="flex items-center text-xs text-[#53634F]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D68A45] mr-2"></span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/contact"
                  className="block text-center bg-transparent hover:bg-[#D68A45]/10 border border-[#D68A45] text-[#D68A45] hover:text-[#8D4F0B] font-bold py-3 rounded-xl text-xs transition-colors duration-300"
                >
                  View Details / Request Rates
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
