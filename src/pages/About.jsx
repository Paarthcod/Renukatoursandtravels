import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Stats from '../sections/Stats';
import CTA from '../sections/CTA';
import { Check, Target, Compass, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#F2E4DE] text-[#241915]">
      <Navbar />

      {/* About Hero */}
      <section className="relative pt-36 pb-20 bg-[#241915] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/maharashtra_landscape.png"
            alt="Scenic Maharashtra"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#D68A45] font-bold text-xs uppercase tracking-widest">Our Identity</span>
            <h1 className="text-4xl md:text-5xl font-bold font-headings mt-2">About Renuka Tours</h1>
            <p className="text-sm md:text-base text-[#F2E4DE]/80 font-light max-w-xl mx-auto mt-4">
              Providing premium luxury taxis, spacious tempo travellers, and executive coaches across Maharashtra since 2016.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story & Mission/Vision */}
      <section className="py-20 max-w-[1280px] mx-auto px-6 space-y-20">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Our Beginnings</span>
            <h2 className="text-3xl font-bold font-headings text-[#241915]">Our Story</h2>
            <p className="text-sm text-[#53634F] leading-relaxed font-light">
              Founded in 2016, Renuka Tours & Travels set out to fill the gap in high-quality, transparent, and chauffeur-driven group travel across Pune and Mumbai. We began with just a single vehicle, focusing entirely on passenger comfort, driver training, and punctual deliveries.
            </p>
            <p className="text-sm text-[#53634F] leading-relaxed font-light">
              Today, our fleet encompasses luxury sedans, family SUVs, specialized tempo travellers, and massive coaches serving thousands of families, corporate clients, and school trips annually.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-lg border border-[#e2d0c8]/60"
          >
            <img
              src="/images/renuka_fleet.png"
              alt="Renuka Fleet Showcase"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-2xl border border-[#e2d0c8]/60 shadow-sm flex items-start space-x-4"
          >
            <div className="p-3 bg-[#8D4F0B]/10 text-[#8D4F0B] rounded-xl">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-headings text-[#241915] mb-2">Our Mission</h3>
              <p className="text-xs text-[#53634F] leading-relaxed font-light">
                To provide safe, comfortable, and reliable road transportation across Maharashtra. We aim to establish premium comfort and complete financial transparency as industry norms.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-8 rounded-2xl border border-[#e2d0c8]/60 shadow-sm flex items-start space-x-4"
          >
            <div className="p-3 bg-[#8D4F0B]/10 text-[#8D4F0B] rounded-xl">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-headings text-[#241915] mb-2">Our Vision</h3>
              <p className="text-xs text-[#53634F] leading-relaxed font-light">
                To become the most trusted group travel partner in Western India, recognized for polite chauffeurs, sanitized modern fleets, and customer-first support operations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats component */}
      <Stats />

      {/* Fleet Showcase Grid in About Page */}
      <section className="py-20 max-w-[1280px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Our Assets</span>
          <h2 className="text-3xl font-bold font-headings text-[#241915] mt-2 mb-4">Our Premium Fleet</h2>
          <p className="text-sm text-[#53634F]">
            We operate and lease a wide range of verified, commercially licensed, and routinely serviced vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Executive Sedans', text: 'Comfortable 4-seater cars for corporate travels, hotel transfers, and small families.', tag: 'AC & GPS' },
            { title: 'Premium MUVs & SUVs', text: 'Spacious 6-7 seat Ertiga and Innova Crysta for high-end comfort during hill station road trips.', tag: 'Innova / Ertiga' },
            { title: 'Luxury Tempo Travellers', text: 'Customized 14-18 seat pushback configurations equipped with screens and sound systems.', tag: 'Pushback Seating' }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-[#e2d0c8]/60 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="inline-block bg-[#8D4F0B]/10 text-[#8D4F0B] text-[10px] font-bold px-2.5 py-1 rounded-full mb-4">
                  {item.tag}
                </span>
                <h3 className="text-lg font-bold font-headings text-[#241915] mb-2">{item.title}</h3>
                <p className="text-xs text-[#53634F] leading-relaxed font-light">{item.text}</p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#e2d0c8]/40">
                <span className="text-[11px] text-[#8D4F0B] font-semibold flex items-center">
                  <Check size={12} className="mr-1" /> Sanitized & Vetted
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}
