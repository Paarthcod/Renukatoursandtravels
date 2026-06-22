import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTA from '../sections/CTA';
import { Phone, Mail, MapPin, Send, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'How do I confirm my booking?',
    answer: 'Once you receive our all-inclusive quotation and agree to the rates, we require a small token advance to block the vehicle. You will receive final driver details via SMS/WhatsApp 12 hours before pickup.'
  },
  {
    question: 'Are parking and toll fees included in the quote?',
    answer: 'Yes! We provide transparent, all-inclusive quotations that cover tolls, state taxes, permit charges, and parking fees, so you never have to make unexpected payments during your trip.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Cancellations made 24 hours prior to travel are eligible for a full refund of the token amount. For cancellations within 24 hours, the advance amount will be held as credit for your next booking.'
  },
  {
    question: 'Are your vehicles commercially licensed and insured?',
    answer: 'Absolutely. All our cars, SUVs, travellers, and buses carry valid commercial registration (yellow plates), comprehensive commercial passenger insurance, and up-to-date fitness certificates.'
  }
];

function FAQItem({ faq }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white border border-[#e2d0c8]/60 rounded-xl overflow-hidden shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left font-headings font-semibold text-sm text-[#241915] focus:outline-none"
      >
        <span>{faq.question}</span>
        {isOpen ? <ChevronUp size={16} className="text-[#8D4F0B]" /> : <ChevronDown size={16} className="text-[#8D4F0B]" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="px-6 pb-4 text-xs text-[#53634F] font-light leading-relaxed"
          >
            {faq.answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Future API integration placeholder
    // POST /api/contact
    try {
      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
      alert(`Message Sent Successfully!\nThank you, ${formData.name}. We will contact you at ${formData.phone} shortly.`);
      setFormData({ name: '', email: '', phone: '', service: 'general', message: '' });
      e.target.reset();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2E4DE] text-[#241915]">
      <Navbar />

      {/* Contact Hero */}
      <section className="relative pt-36 pb-20 bg-[#241915] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/maharashtra_landscape.png"
            alt="Scenic road"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#D68A45] font-bold text-xs uppercase tracking-widest">Connect With Us</span>
            <h1 className="text-4xl md:text-5xl font-bold font-headings mt-2">Contact & Support</h1>
            <p className="text-sm md:text-base text-[#F2E4DE]/80 font-light max-w-xl mx-auto mt-4">
              Have questions about booking availability, corporate accounts, or route quotes? Get in touch with our team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid Info & Form */}
      <section className="py-20 max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Info Column */}
        <div className="space-y-8">
          <div>
            <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest font-headings">Office Hours: 24 / 7</span>
            <h2 className="text-3xl font-bold font-headings text-[#241915] mt-2 mb-4">How to Reach Us</h2>
            <p className="text-sm text-[#53634F] font-light leading-relaxed">
              Our travel consultants are available round-the-clock to prepare quotes, track active dispatches, and coordinate route schedules.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-[#8D4F0B]/10 rounded-xl text-[#8D4F0B]">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#241915]">Phone Call Support</h4>
                <p className="text-xs text-[#53634F] mt-1">
                  <a href="tel:+919876543210" className="hover:text-[#8D4F0B]">+91 98765 43210</a> / <a href="tel:+919876543211" className="hover:text-[#8D4F0B]">+91 98765 43211</a>
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-[#8D4F0B]/10 rounded-xl text-[#8D4F0B]">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#241915]">Email Enquiries</h4>
                <p className="text-xs text-[#53634F] mt-1">
                  <a href="mailto:info@renukatours.com" className="hover:text-[#8D4F0B]">info@renukatours.com</a> / <a href="mailto:bookings@renukatours.com" className="hover:text-[#8D4F0B]">bookings@renukatours.com</a>
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="p-3 bg-[#8D4F0B]/10 rounded-xl text-[#8D4F0B]">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#241915]">Main Branch Address</h4>
                <p className="text-xs text-[#53634F] mt-1 leading-relaxed">
                  Office 302, Premium Heights, Opposite Metro Station, Karve Road, Pune, Maharashtra - 411004
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-[#eddcd5]/50 h-[220px] rounded-2xl flex flex-col items-center justify-center p-6 border border-[#e2d0c8]/60 text-center">
            <MapPin size={32} className="text-[#8D4F0B] mb-2 animate-bounce" />
            <h4 className="text-sm font-bold text-[#241915] mb-1">Karve Road Office Metro Station</h4>
            <p className="text-xs text-[#53634F] font-light max-w-xs">Karve Road, Pune. Chauffeurs depart from here 24/7.</p>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#e2d0c8]/60 shadow-sm">
          <h3 className="text-xl font-bold font-headings text-[#241915] mb-6">Request A Callback</h3>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Full Name"
                className="w-full px-4 py-3 border border-[#e2d0c8] rounded-xl text-xs focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-[#e2d0c8] rounded-xl text-xs focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
              />
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Mobile Number"
                className="w-full px-4 py-3 border border-[#e2d0c8] rounded-xl text-xs focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
              />
            </div>
            <div>
              <select
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-[#e2d0c8] rounded-xl text-xs focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none appearance-none bg-white"
              >
                <option value="general">General Enquiry</option>
                <option value="package">Package Booking</option>
                <option value="rental">Vehicle Rental</option>
                <option value="corporate">Corporate Shuttle</option>
              </select>
            </div>
            <div>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Write details about your travel requirement (Date, route, vehicle...)"
                className="w-full px-4 py-3 border border-[#e2d0c8] rounded-xl text-xs focus:ring-2 focus:ring-[#8D4F0B] focus:outline-none"
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#D68A45] hover:bg-[#8D4F0B] text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors duration-300 shadow-sm"
            >
              <Send size={14} />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </motion.button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#eddcd5]/30">
        <div className="max-w-[700px] mx-auto px-6 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[#8D4F0B] font-bold text-xs uppercase tracking-widest">Questions</span>
            <h2 className="text-3xl font-bold font-headings text-[#241915]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}
