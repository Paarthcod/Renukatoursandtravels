import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#241915] rounded-3xl p-8 md:p-16 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#a66113]/30 overflow-hidden relative"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#8D4F0B]/10 blur-2xl"></div>
        <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#D68A45]/5 blur-2xl"></div>

        <div className="space-y-4 max-w-xl text-center lg:text-left relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold font-headings leading-tight">
            Ready For Your Next Journey?
          </h2>
          <p className="text-sm md:text-base text-[#F2E4DE]/90 font-light leading-relaxed">
            Get an instant custom quotation for any route, duration, or vehicle specification. Call us or message us on WhatsApp for rapid, professional booking assistance.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center relative z-10">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="tel:+919876543210"
            className="bg-[#D68A45] hover:bg-[#8D4F0B] text-white px-8 py-4 rounded-xl font-bold text-sm flex items-center space-x-2 transition-all duration-300 shadow-md"
          >
            <Phone size={16} />
            <span>Call +91 98765 43210</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/919876543210?text=Hi%20Renuka%20Tours,%20I'd%20like%20to%20book%20a%20vehicle."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-white hover:text-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-sm flex items-center space-x-2 transition-all duration-300 shadow-md"
          >
            <MessageSquare size={16} />
            <span>WhatsApp Us</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
