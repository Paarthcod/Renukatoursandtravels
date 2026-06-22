import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, ThumbsUp, Wrench, Users, Clock } from 'lucide-react';

const benefits = [
  {
    title: 'Experienced Drivers',
    desc: 'Professionally trained, vetted, and polite chauffeurs with years of local road expertise.',
    icon: <Users className="w-5 h-5" />
  },
  {
    title: 'Maintained Fleet',
    desc: 'Rigorous inspection standards, regular detailing, and top safety verification systems.',
    icon: <Wrench className="w-5 h-5" />
  },
  {
    title: '24/7 Support',
    desc: 'Assistance matrix active day and night for itinerary changes or live tracking.',
    icon: <Clock className="w-5 h-5" />
  },
  {
    title: 'Transparent Billing',
    desc: 'Fixed, all-inclusive pricing outlines with zero hidden costs, tolls, or fee surprises.',
    icon: <ShieldCheck className="w-5 h-5" />
  }
];

const timelineSteps = [
  {
    num: '01',
    title: 'Submit Inquiry',
    desc: 'Tell us your dates, destinations, and preferred vehicle class through our simple modal.'
  },
  {
    num: '02',
    title: 'Receive Pricing',
    desc: 'Get an all-inclusive custom quote directly via email or WhatsApp within 15 minutes.'
  },
  {
    num: '03',
    title: 'Confirm Booking',
    desc: 'Complete confirmation securely and receive chauffeur trip details 12 hours prior.'
  },
  {
    num: '04',
    title: 'Travel in Comfort',
    desc: 'Sit back and enjoy a smooth, reliable, and premium road trip to your destination.'
  }
];

export default function Whychooseus() {
  return (
    <section id="about" className="py-20 bg-[#eddcd5]/30 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Side: Benefits */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div>
            <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold font-headings text-[#241915] mt-2 mb-4">
              A Decade of Travel Excellence
            </h2>
            <p className="text-sm text-[#53634F] font-light leading-relaxed">
              We coordinate high-quality logistics, tour operations, and car leasing services across Maharashtra, ensuring passenger safety, comfort, and absolute reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-[#e2d0c8]/40 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#8D4F0B]/10 text-[#8D4F0B] flex items-center justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h4 className="text-sm font-bold text-[#241915] mb-1">{benefit.title}</h4>
                  <p className="text-xs text-[#53634F] font-light leading-relaxed">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Timeline steps */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div>
            <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Our Flow</span>
            <h2 className="text-3xl md:text-4xl font-bold font-headings text-[#241915] mt-2 mb-4">
              How It Works
            </h2>
            <p className="text-sm text-[#53634F] font-light leading-relaxed">
              Booking your customized premium trip with Renuka Tours is a quick, seamless, and transparent process.
            </p>
          </div>

          <div className="relative border-l border-[#8D4F0B]/30 pl-8 ml-4 space-y-8">
            {timelineSteps.map((step, idx) => (
              <div key={idx} className="relative group">
                {/* Step indicator dot */}
                <div className="absolute -left-[45px] top-0.5 w-8 h-8 rounded-full bg-[#8D4F0B] text-white font-headings font-extrabold text-xs flex items-center justify-center border-4 border-[#F2E4DE] shadow-sm group-hover:bg-[#D68A45] transition-colors duration-300">
                  {step.num}
                </div>
                <h4 className="text-base font-bold text-[#241915]">{step.title}</h4>
                <p className="text-xs text-[#53634F] font-light leading-relaxed mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
