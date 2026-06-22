import React from 'react';
import { motion } from 'framer-motion';
import { Building, Building2 } from 'lucide-react';

const corporatePartners = [
  { name: 'Tata Motors', icon: <Building size={20} /> },
  { name: 'Marriott Hotels', icon: <Building2 size={20} /> },
  { name: 'Symbiosis Uni', icon: <Building size={20} /> },
  { name: 'Infosys Ltd', icon: <Building2 size={20} /> },
  { name: 'Bajaj Auto', icon: <Building size={20} /> }
];

export default function Trustsection() {
  return (
    <section className="py-12 bg-transparent text-center border-b border-[#e2d0c8]/20">
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-[#53634F] uppercase mb-8"
        >
          Trusted by Leading Corporate & Education Partners
        </motion.p>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-items-center opacity-70">
          {corporatePartners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.8, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-lg font-bold text-[#241915]/80 cursor-default"
            >
              {partner.icon}
              <span className="font-headings">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
