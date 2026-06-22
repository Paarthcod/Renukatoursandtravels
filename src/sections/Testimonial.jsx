import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Prasad Deshmukh',
    type: 'Pune (Family Trip)',
    text: 'We booked an 18-seater Tempo Traveller for a 3-day family trip to Mahabaleshwar. The vehicle was spotless, AC was great, and the pushback seats were very comfy. The driver was extremely patient on the hill roads.',
    rating: 5
  },
  {
    name: 'Meera Kapoor',
    type: 'HR Director, TechCorp Mumbai',
    text: 'Renuka Travels is our default partner for all corporate pick-ups. Their SUVs are premium, drivers are well-groomed and polite, and they always arrive 15 minutes early. Spotless billing invoice every single time.',
    rating: 5
  },
  {
    name: 'Principal Sharma',
    type: 'Greenwood International',
    text: 'Booked a 35-seater luxury bus for a school field trip. The school children had a fantastic time. The bus was clean and equipped with good safety gear, and the driver followed strict speed limit guidelines.',
    rating: 5
  }
];

export default function Testimonial() {
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Reviews</span>
        <h2 className="text-3xl md:text-4xl font-bold font-headings text-[#241915] mt-2 mb-4">
          Customer Testimonials
        </h2>
        <p className="text-base text-[#53634F]">
          Read what our happy families, corporate clients, and school groups say about our premium service.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        transition={{ staggerChildren: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            className="bg-white rounded-2xl p-6 border border-[#e2d0c8]/50 shadow-sm flex flex-col justify-between relative hover:shadow-md transition-shadow duration-300"
          >
            <Quote className="absolute right-6 top-6 w-8 h-8 text-[#8D4F0B]/10" />
            
            <div>
              <div className="flex space-x-1 text-[#D68A45] mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-[#241915]/80 font-light italic leading-relaxed mb-6">
                "{t.text}"
              </p>
            </div>

            <div className="flex items-center space-x-3 pt-4 border-t border-[#e2d0c8]/40">
              <div className="w-10 h-10 rounded-full bg-[#8D4F0B]/10 text-[#8D4F0B] flex items-center justify-center font-bold font-headings">
                {t.name[0]}
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#241915]">{t.name}</h4>
                <span className="text-[10px] text-[#53634F]">{t.type}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
