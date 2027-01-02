import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Compass, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Yatra Packages', path: '/packages' },
    { name: 'Sacred Experiences', path: '/experiences' },
    { name: 'Darshan Guide', path: '/guide' },
    { name: 'Blog', path: '/blog' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Blessing Strip */}
      {/* <div className="bg-maroon-900 text-cream-200 text-xs py-1.5 px-4 text-center tracking-wider font-medium flex items-center justify-between border-b border-gold-500/20">
        <div className="hidden md:flex items-center space-x-2 text-gold-300">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>ॐ नमः शिवाय | Har Har Mahadev • Official Spiritual Pilgrimage Desk</span>
        </div>
        <div className="mx-auto md:mx-0 flex items-center space-x-4">
          <a
            href="tel:+916391123302"
            className="flex items-center space-x-1.5 hover:text-gold-300 transition-colors"
          >
            <Phone className="w-3 h-3 text-saffron-400" />
            <span>24x7 Yatra Helpline: +91 63911 23302</span>
          </a>
        </div>
      </div> */}

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-cream-100/95 backdrop-blur-md shadow-md border-b border-gold-300/40 py-2.5'
            : 'bg-cream-100 border-b border-gold-200/60 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo (Updated to Image) */}
            <Link to="/" className="flex items-center space-x-3 group -ml-2 sm:-ml-4 lg:-ml-6 xl:-ml-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shadow-md border-2 border-gold-400 group-hover:scale-105 transition-transform duration-300 bg-white shrink-0">
                <img 
                  src="/images/kashilogo4-96.webp" 
                  alt="Make You Kashi Trip Logo" 
                  width="96"
                  height="96"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Agar image load na ho toh fallback text dikhaye
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.innerHTML = '<span class="font-playfair text-xl font-bold tracking-tight text-maroon-900">ॐ</span>';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-playfair font-bold text-base sm:text-xl lg:text-2xl text-maroon-900 tracking-tight leading-none group-hover:text-maroon-700 transition-colors">
                  Make You Kashi Trip
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-gold-700 mt-1">
                  Sacred Kashi & Jyotirlinga Yatra
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-maroon-900 bg-gold-200/50 font-semibold shadow-xs'
                        : 'text-stone-700 hover:text-maroon-800 hover:bg-gold-100/60'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* CTA Action */}
            <div className="hidden sm:flex items-center space-x-3">
              <Link
                to="/packages"
                className="bg-gradient-to-r from-maroon-700 via-maroon-800 to-maroon-900 hover:from-maroon-800 hover:to-maroon-950 text-gold-100 px-5 py-2.5 rounded-full font-medium text-sm shadow-md hover:shadow-lg transition-all duration-200 border border-gold-400/40 flex items-center space-x-2"
              >
                <Compass className="w-4 h-4 text-gold-300" />
                <span>Explore Yatras</span>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center lg:hidden space-x-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-maroon-800 hover:bg-gold-100 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-cream-100 border-t border-gold-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-base font-medium ${
                    isActive
                      ? 'bg-maroon-700 text-cream-100 font-semibold'
                      : 'text-stone-700 hover:bg-gold-100'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-gold-200">
              <Link
                to="/packages"
                className="block text-center w-full bg-maroon-700 text-gold-200 py-3 rounded-lg font-medium shadow-sm"
              >
                Book Your Sacred Yatra
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
