import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const socialLinks = [
  {
    label: 'Facebook',
    icon: (
      <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    label: 'Instagram',
    icon: (
      <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.81.055.97.044 1.5.206 1.85.342.462.18.792.394 1.14.743.349.349.562.678.743 1.14.136.35.298.88.342 1.85.047 1.026.055 1.38.055 3.81s-.008 2.784-.055 3.81c-.044.97-.206 1.5-.342 1.85-.18.462-.394.792-.743 1.14-.349.349-.678.562-1.14.743-.35.136-.88.298-1.85.342-1.026.047-1.38.055-3.81.055s-2.784-.008-3.81-.055c-.97-.044-1.5-.206-1.85-.342-.462-.18-.792-.394-1.14-.743-.349-.349-.562-.678-.743-1.14-.136-.35-.298-.88-.342-1.85C2.008 15.026 2 14.67 2 12.315s.008-2.784.055-3.81c.044-.97.206-1.5.342-1.85.18-.462.394-.792.743-1.14.349-.349.678-.562 1.14-.743.35-.136.88-.298 1.85-.342 1.026-.047 1.38-.055 3.81-.055zm-1.1-1.995C8.89 0 8.486.008 7.377.055c-1.108.05-1.864.226-2.527.484-.685.266-1.266.622-1.844 1.201-.58.578-.936 1.16-1.201 1.844-.258.663-.434 1.419-.484 2.527C.008 7.377 0 8.89 0 11.185c0 2.296.008 2.7 0 3.81.05 1.108.226 1.864.484 2.527.266.685.622 1.266 1.201 1.844.578.58 1.16.936 1.844 1.201.663.258 1.419.434 2.527.484 1.108.047 1.512.055 3.81.055 2.296 0 2.704-.008 3.81-.055 1.108-.05 1.864-.226 2.527-.484.685-.266 1.266-.622 1.844-1.201.578-.578.936-1.16 1.201-1.844.258-.663.434-1.419.484-2.527.047-1.108.055-1.512.055-3.81 0-2.296-.008-2.704-.055-3.81-.05-1.108-.226-1.864-.484-2.527-.266-.685-.622-1.266-1.201-1.844-.578-.578-1.16-.936-1.844-1.201-.663-.258-1.419-.434-2.527-.484C15.486.008 15.078 0 12.784 0h-1.568zm0 5.442a5.742 5.742 0 100 11.484 5.742 5.742 0 000-11.484zm0 9.484a3.742 3.742 0 110-7.484 3.742 3.742 0 010 7.484zm5.666-9.742a1.353 1.353 0 100-2.706 1.353 1.353 0 000 2.706z" clipRule="evenodd" />
      </svg>
    )
  },
  {
    label: 'Twitter',
    icon: (
      <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
      </svg>
    )
  },
  {
    label: 'LinkedIn',
    icon: (
      <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
      </svg>
    )
  }
];

export default function Footer() {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = new FormData(e.target).get('email');
    alert(`Thank you for subscribing, ${email}!`);
    e.target.reset();
  };

  return (
    <footer className="bg-[#241915] text-[#F2E4DE] pt-24 pb-12 border-t border-[#F2E4DE]/10">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-[#F2E4DE]/10">
        {/* Col 1: About */}
        <div className="space-y-4">
          <Link to="/" className="text-2xl font-bold text-[#D68A45] tracking-wide block">
            Renuka Tours
          </Link>
          <p className="text-xs text-[#F2E4DE]/70 leading-relaxed font-light">
            Providing premium luxury taxis, tempo travellers, and executive coaches across Maharashtra since 2016. Your comfort and safety are our priorities.
          </p>
          <div className="flex space-x-4 pt-2">
            {socialLinks.map((social, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#F2E4DE] hover:bg-[#D68A45] hover:text-[#241915] transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2 text-xs text-[#F2E4DE]/80 font-light">
            <li>
              <Link to="/" className="hover:text-[#D68A45] transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/packages" className="hover:text-[#D68A45] transition-colors duration-200">
                Travel Packages
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#D68A45] transition-colors duration-200">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#D68A45] transition-colors duration-200">
                Contact & Support
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Contact Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact Us</h3>
          <ul className="space-y-3 text-xs text-[#F2E4DE]/80 font-light">
            <li className="flex items-start space-x-3">
              <Phone size={14} className="text-[#D68A45] mt-0.5" />
              <span>
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <Mail size={14} className="text-[#D68A45] mt-0.5" />
              <span>
                <a href="mailto:info@renukatours.com" className="hover:text-white transition-colors">
                  info@renukatours.com
                </a>
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin size={14} className="text-[#D68A45] mt-0.5" />
              <span className="leading-relaxed">
                Office 302, Premium Heights, Opposite Metro Station, Karve Road, Pune, MH - 411004
              </span>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter</h3>
          <p className="text-xs text-[#F2E4DE]/70 leading-relaxed font-light">
            Subscribe to our newsletter for seasonal travel discounts and new package deals.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email Address"
              className="bg-white/10 text-white border border-white/20 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#D68A45] flex-grow placeholder-[#F2E4DE]/40"
            />
            <button
              type="submit"
              className="bg-[#D68A45] hover:bg-[#8D4F0B] text-white px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center"
              aria-label="Subscribe"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-[1280px] mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#F2E4DE]/50 font-light gap-4">
        <p>© 2026 Renuka Tours. All Rights Reserved. Designed for Luxury Travel.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
}
