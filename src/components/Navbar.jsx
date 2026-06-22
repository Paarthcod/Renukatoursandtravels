import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall } from 'lucide-react';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Packages', path: '/packages' },
  { name: 'Fleet', path: '/#fleet' },
  { name: 'Corporate', path: '/#corporate' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isLinkActive = (item) => {
    if (item.path.startsWith('/#')) {
      return location.pathname === '/' && location.hash === item.path.substring(1);
    }
    return location.pathname === item.path && !location.hash;
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F2E4DE]/90 backdrop-blur-md shadow-md border-b border-[#e2d0c8]/60'
          : 'bg-[#F2E4DE] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-[80px] flex items-center justify-between">
        {/* Left: Text Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-[#8D4F0B] tracking-wide flex items-center focus:outline-none focus:ring-2 focus:ring-[#D68A45] rounded-md px-2"
          aria-label="Renuka Tours Homepage"
        >
          Renuka Tours
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = isLinkActive(item);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-[16px] font-medium relative py-2 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#D68A45] rounded-sm px-1 ${
                  isActive ? 'text-[#8D4F0B]' : 'text-[#241915] hover:text-[#8D4F0B]'
                } group`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#8D4F0B] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="inline-block bg-[#D68A45] text-white font-semibold text-[15px] px-6 py-2.5 rounded-full shadow-sm transition-all duration-300 hover:bg-[#8D4F0B] hover:-translate-y-[2px] hover:shadow-md active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#8D4F0B] focus:ring-offset-2 focus:ring-offset-[#F2E4DE]"
            aria-label="Get a travel quote"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#241915] hover:text-[#8D4F0B] p-2 focus:outline-none focus:ring-2 focus:ring-[#8D4F0B] rounded-md transition-colors"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Slide-down Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#F2E4DE] border-b border-[#e2d0c8]/60"
          >
            <nav className="flex flex-col space-y-4 px-6 py-6" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isActive = isLinkActive(item);
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-[16px] font-medium py-2 transition-all duration-300 border-l-2 pl-4 focus:outline-none ${
                      isActive
                        ? 'text-[#8D4F0B] border-[#8D4F0B] bg-[#eddcd5]/50'
                        : 'text-[#241915] border-transparent hover:text-[#8D4F0B] hover:border-[#D68A45]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-[#e2d0c8]/60">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-[#D68A45] text-white font-semibold text-[16px] py-3 rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 hover:bg-[#8D4F0B]"
                >
                  <PhoneCall size={18} />
                  <span>Get Quote</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
