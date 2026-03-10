import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Coffee, Menu as MenuIcon, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/menu', label: 'Menu' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Floating Coffee Beans */}
      <div className="coffee-beans-bg">
        <div className="floating-bean" style={{ fontSize: '32px' }}>☕</div>
        <div className="floating-bean" style={{ fontSize: '28px' }}>☕</div>
        <div className="floating-bean" style={{ fontSize: '36px' }}>☕</div>
        <div className="floating-bean" style={{ fontSize: '30px' }}>☕</div>
        <div className="floating-bean" style={{ fontSize: '34px' }}>☕</div>
      </div>

      {/* Ambient Light Orbs */}
      <div className="ambient-orb ambient-orb-1"></div>
      <div className="ambient-orb ambient-orb-2"></div>

      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'premium-navbar py-3'
            : 'bg-transparent py-5'
        }`}
        data-testid="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 group" data-testid="logo-link">
              <Coffee className="w-8 h-8 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(212,163,115,0.8)] transition-all" />
              <span className="text-xl md:text-2xl font-heading font-bold luxury-gradient-text">
                Chennapatnam Filter Coffee
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-[#F5F5DC] hover:text-[#D4A373] font-medium transition-all relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4A373] after:transition-all hover:after:w-full after:shadow-[0_0_10px_rgba(212,163,115,0.8)] ${
                    location.pathname === link.to ? 'text-[#D4A373]' : ''
                  }`}
                  data-testid={`nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:9966694748"
                className="premium-button text-white rounded-full px-6 py-2 font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(212,163,115,0.6)] flex items-center gap-2 relative z-10"
                data-testid="call-button"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            <button
              className="md:hidden text-[#D4A373]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-card overflow-hidden mt-2 rounded-2xl"
              data-testid="mobile-menu"
            >
              <div className="px-4 py-4 space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block py-2 text-[#F5F5DC] hover:text-[#D4A373] font-medium transition-colors ${
                      location.pathname === link.to ? 'text-[#D4A373]' : ''
                    }`}
                    data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="tel:9966694748"
                  className="block premium-button text-white rounded-full px-6 py-3 font-medium text-center relative z-10"
                  data-testid="mobile-call-button"
                >
                  Call Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      <footer className="bg-[#1a0f0a]/80 backdrop-blur-xl border-t border-[#D4A373]/10 text-[#F5F5DC] py-12 relative z-10" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4 group">
                <Coffee className="w-6 h-6 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.5)]" />
                <span className="text-xl font-heading font-bold luxury-gradient-text">Chennapatnam Filter Coffee</span>
              </div>
              <p className="text-[#D4A373]/70 text-sm">
                Authentic South Indian Coffee Experience
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4 text-[#D4A373]">Quick Links</h3>
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block text-[#F5F5DC]/80 hover:text-[#D4A373] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-lg mb-4 text-[#D4A373]">Contact</h3>
              <p className="text-[#F5F5DC]/80 text-sm mb-2">MVP Colony, Visakhapatnam</p>
              <p className="text-[#F5F5DC]/80 text-sm mb-2">Phone: 99666 94748</p>
              <p className="text-[#F5F5DC]/80 text-sm">Open Daily: 5:00 AM - 10:00 PM</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#D4A373]/10 text-center text-[#D4A373]/60 text-sm">
            <p>© 2026 Chennapatnam Filter Coffee. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;