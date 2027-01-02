import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Heart, Sparkles, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-maroon-950 text-cream-200 border-t-4 border-gold-500 pt-16 pb-8">
      {/* Sacred Mantra Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-12 border-b border-gold-500/20">
        <div className="inline-flex items-center space-x-2 text-gold-400 mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="font-playfair text-lg sm:text-xl italic font-semibold text-gold-300">
            "काशी विश्वनाथ समं न तीर्थं, न विश्वनाथ समं च दैवतम्"
          </span>
          <Sparkles className="w-4 h-4" />
        </div>
        <p className="text-xs text-stone-400 max-w-xl mx-auto mt-1">
          There is no pilgrimage like Kashi, and no deity equal to Lord Vishwanath. Welcome to your spiritual awakening.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {/* Wahi Logo Code Jo Tune Bola */}
              <div className="w-11 h-11 rounded-full overflow-hidden shadow-md border-2 border-gold-400 group-hover:scale-105 transition-transform duration-300 bg-white shrink-0">
                <img 
                  src="/images/kashilogo4-96.webp" 
                  alt="Make You Kashi Trip Logo" 
                  width="96"
                  height="96"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    // Agar image load na ho toh fallback text dikhaye
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.innerHTML = '<span class="font-playfair text-xl font-bold tracking-tight text-maroon-900 flex items-center justify-center h-full w-full">ॐ</span>';
                  }}
                />
              </div>
              <span className="font-playfair font-bold text-2xl text-gold-300 tracking-tight">
                Make You Kashi Trip
              </span>
            </div>
            <p className="text-sm text-stone-300 leading-relaxed">
              Explore yatra itineraries across Kashi, Ayodhya, Prayagraj and other destinations. Review each package for its route, duration and listed inclusions.
            </p>
            <div className="pt-2 flex items-center space-x-2 text-gold-400 text-xs">
              <ShieldCheck className="w-4 h-4 text-saffron-400" />
              <span>Package Details &amp; Yatra Enquiries</span>
            </div>
          </div>

          {/* Sacred Yatras */}
          <div>
            <h2 className="font-playfair font-bold text-lg text-gold-300 mb-4 tracking-wide border-b border-gold-500/30 pb-2">
              Sacred Circuits
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link to="/packages/divine-kashi-darshan-3d2n" className="hover:text-gold-400 transition-colors">
                  • Kashi Vishwanath Tour Package (3 Days)
                </Link>
              </li>
              <li>
                <Link to="/packages/kashi-ayodhya-prayagraj-sangam-5d4n" className="hover:text-gold-400 transition-colors">
                  • Ayodhya Varanasi Prayagraj Tour (5 Days)
                </Link>
              </li>
              <li>
                <Link to="/packages/ayodhya-ram-lalla-darshan-kashi-special-3d2n" className="hover:text-gold-400 transition-colors">
                  • Varanasi to Ayodhya Tour Package (3 Days)
                </Link>
              </li>
              <li>
                <Link to="/packages/ramayana-circuit-ayodhya-chitrakoot-kashi-7d6n" className="hover:text-gold-400 transition-colors">
                  • Grand Ramayana Circuit (7D/6N)
                </Link>
              </li>
              <li>
                <Link to="/packages/kashi-shaktipeeth-vindhyachal-darshan-4d3n" className="hover:text-gold-400 transition-colors">
                  • Vindhyachal Shaktipeeth (4D/3N)
                </Link>
              </li>
              <li>
                <Link to="/packages/ujjain-omkareshwar-kashi-maha-jyotirlinga-6d5n" className="hover:text-gold-400 transition-colors">
                  • Kashi to Mahakaleshwar Jyotirlinga
                </Link>
              </li>
            </ul>
          </div>

          {/* Temple Guide & Quick Links */}
          <div>
            <h2 className="font-playfair font-bold text-lg text-gold-300 mb-4 tracking-wide border-b border-gold-500/30 pb-2">
              Pilgrim Resources
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link to="/guide" className="hover:text-gold-400 transition-colors">
                  • Kashi Vishwanath Darshan Rules
                </Link>
              </li>
              <li>
                <Link to="/guide" className="hover:text-gold-400 transition-colors">
                  • Darshan & Aarti Planning
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-gold-400 transition-colors">
                  • Dashashwamedh Ganga Aarti Guide
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-gold-400 transition-colors">
                  • Kashi Travel Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-400 transition-colors">
                  • Kashi Pilgrimage Planning
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold-400 transition-colors">
                  • Custom Private Group Yatras
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-gold-400 transition-colors">
                  • Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Pilgrimage Helpdesk Contact */}
          <div>
            <h2 className="font-playfair font-bold text-lg text-gold-300 mb-4 tracking-wide border-b border-gold-500/30 pb-2">
              Kashi Helpdesk
            </h2>
            <div className="space-y-3 text-sm text-stone-300">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-saffron-400 shrink-0 mt-0.5" />
                <span>Ravidrapuri near smile dental, Varanasi, 221010, Uttar Pradesh</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-saffron-400 shrink-0" />
                <div>
                  <a href="tel:+916391123302" className="hover:text-gold-400 font-semibold block">
                    +91 63911 23302
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-saffron-400 shrink-0" />
                <a href="mailto:Makeyourkashitrip@gmail.com" className="hover:text-gold-400">
                  Makeyourkashitrip@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-gold-500/10 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400">
        <p>© {new Date().getFullYear()} Make You Kashi Trip. All rights reserved. Blessed by Kashi Vishwanath.</p>
        <p className="mt-2 sm:mt-0 flex items-center space-x-1">
          <span>Crafted with devotion for Sanatan Yatris</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 mx-1" />
          <span>in Varanasi</span>
        </p>
      </div>
    </footer>
  );
}
