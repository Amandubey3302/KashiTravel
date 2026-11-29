import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Users,
  Search,
  CheckCircle,
  MapPin,
  Clock,
  Flame,
  Sunrise,
  HeartHandshake,
  Star,
  Quote
} from 'lucide-react';
import client from '../../api/client';
import PackageCard from '../../components/common/PackageCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import InquiryModal from '../../components/common/InquiryModal';

export default function HomePage() {
  const [featuredPackages, setFeaturedPackages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchDestination, setSearchDestination] = useState('');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [pkgRes, revRes] = await Promise.all([
          client.get('/packages?featured=true').catch(() => ({ data: { packages: [] } })),
          client.get('/reviews?limit=3').catch(() => ({ data: { reviews: [] } }))
        ]);

        if (pkgRes.data && pkgRes.data.packages) {
          setFeaturedPackages(pkgRes.data.packages);
        }
        if (revRes.data && revRes.data.reviews) {
          setReviews(revRes.data.reviews);
        }
      } catch (err) {
        console.error('Failed to fetch home data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchDestination.trim()) {
      navigate(`/packages?search=${encodeURIComponent(searchDestination.trim())}`);
    } else {
      navigate('/packages');
    }
  };

  const experiences = [
    {
      title: 'Maha Ganga Aarti at Dashashwamedh',
      description: 'Witness the synchronized multi-tiered brass lamp ritual invoking Mother Ganga from exclusive private bajra boats.',
      image: '/images/assi-ghat-ganga-aarti.jpg',
      tag: 'Sacred Ritual'
    },
    {
      title: 'Subah-e-Banaras Dawn Boat Odyssey',
      description: 'Experience holy chants, sitar ragas, and Vedic Surya Namaskar as the sun ascends across 84 ancient stone ghats.',
      image: '/images/assi-ghat.jpg',
      tag: 'Dawn Awakening'
    },
    {
      title: 'Shri Kashi Vishwanath VIP Darshan',
      description: 'Hassle-free Sugam Darshan and Sanctum Sanctorum Rudrabhishek at the golden spire Jyotirlinga corridor.',
      image: '/images/vishwanath-temple.jpg',
      tag: 'VIP Sugam Darshan'
    },
    {
      title: 'Ayodhya Shri Ram Janmabhoomi Darshan',
      description: 'Experience divine tranquility at the newly consecrated grand temple of Maryada Purushottam Shri Ram Lalla.',
      image: '/images/ayodhya-ram-mandir.jpg',
      tag: 'Ramayana Circuit'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Real Spiritual HD Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('/images/assi-ghat-ganga-aarti.jpg')`
          }}
        />
        {/* Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-maroon-950/70 to-black/40" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream-100 py-16">
          {/* Sacred Pill Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-maroon-800/80 to-saffron-700/80 border border-gold-400/50 backdrop-blur-md px-4 py-1.5 rounded-full text-gold-300 text-xs sm:text-sm font-semibold mb-6 shadow-lg animate-fade-in">
            <Sparkles className="w-4 h-4 text-gold-300 animate-spin [animation-duration:6s]" />
            <span>ॐ नमः शिवाय • Sacred Pilgrimage & VIP Temple Yatras</span>
          </div>

          {/* Heading */}
          <h1 className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-6 drop-shadow-md">
            Explore the Eternal <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-saffron-400">
               City of Kashi 
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-stone-200 font-light leading-relaxed mb-10 drop-shadow">
            From morning ghat walks and temple visits to stays and local rides, plan your Banaras visit without any hassle.
          </p>

          {/* Search / Yatra Finder Bar */}
          <form
            onSubmit={handleSearch}
            className="bg-white/95 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl shadow-2xl max-w-3xl mx-auto border-2 border-gold-400 flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-stone-800"
          >
            <div className="flex-1 flex items-center px-3 w-full">
              <MapPin className="w-5 h-5 text-saffron-600 shrink-0 mr-2" />
              <input
                type="text"
                value={searchDestination}
                onChange={(e) => setSearchDestination(e.target.value)}
                placeholder="Where does your soul wish to visit? (e.g. Kashi, Ayodhya, Prayagraj, Ujjain)"
                className="w-full text-sm font-medium focus:outline-none bg-transparent placeholder-stone-400"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-maroon-700 via-maroon-800 to-maroon-900 hover:from-maroon-800 hover:to-maroon-950 text-gold-200 px-6 py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 shrink-0 border border-gold-400/30"
            >
              <Search className="w-4 h-4 text-gold-400" />
              <span>Search Yatras</span>
            </button>
          </form>

          {/* Quick Stats Pill */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-cream-200 text-xs sm:text-sm">
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-2xl font-bold text-gold-400">10,000+</p>
              <p className="text-stone-300">Pilgrims Blessed</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-2xl font-bold text-gold-400">100%</p>
              <p className="text-stone-300">Satvik Hospitality</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-2xl font-bold text-gold-400">24/7</p>
              <p className="text-stone-300">Yatra Helpline</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-2xl font-bold text-gold-400">VIP</p>
              <p className="text-stone-300">Sugam Darshan Pass</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED YATRA PACKAGES (FETCHED FROM BACKEND API) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-saffron-700 bg-saffron-100/70 px-3 py-1 rounded-full mb-3 border border-saffron-300/40">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Divine Circuits</span>
          </div>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-maroon-900 tracking-tight">
            Featured Sacred Yatra Packages
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3">
            Handcrafted spiritual journeys across holy shrines, sacred rivers, and Jyotirlingas with pure Satvik arrangements.
          </p>
        </div>

        {/* Dynamic packages list */}
        {loading ? (
          <LoadingSpinner text="Fetching Featured Pilgrimages from Kashi Desk..." />
        ) : featuredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-gold-200 max-w-md mx-auto shadow-sm">
            <p className="font-playfair text-xl text-maroon-900 font-bold mb-2">No Featured Packages Found</p>
            <p className="text-sm text-stone-500 mb-4">Please run the package seed script or browse all packages.</p>
            <Link
              to="/packages"
              className="inline-block bg-maroon-700 text-gold-200 px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              Browse All Packages
            </Link>
          </div>
        )}

        <div className="mt-14 text-center">
          <Link
            to="/packages"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-maroon-800 to-maroon-900 hover:from-maroon-900 hover:to-black text-gold-200 px-8 py-3.5 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all border border-gold-500/40"
          >
            <span>Explore All 15+ Sacred Yatras</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </div>
      </section>

      {/* SACRED EXPERIENCES SECTION */}
      <section className="py-20 bg-gradient-to-b from-maroon-950 to-maroon-900 text-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400 bg-gold-900/50 border border-gold-500/30 px-3 py-1 rounded-full">
              Divine Encounters
            </span>
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-gold-200 mt-3 tracking-tight">
              Timeless Spiritual Experiences
            </h2>
            <p className="text-stone-300 text-sm sm:text-base mt-2">
              Beyond sightseeing: touch the transcendent spiritual aura of ancient India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="bg-maroon-900/60 rounded-2xl overflow-hidden border border-gold-500/30 hover:border-gold-400 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={exp.image}
                    alt={`${exp.title} - ${exp.tag}`}
                    onError={(e) => {
                      e.currentTarget.src = '/images/assi-ghat-ganga-aarti.jpg';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-gold-300 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-gold-500/30">
                    {exp.tag}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-playfair font-bold text-lg text-gold-200 mb-2 group-hover:text-gold-300 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/experiences"
              className="inline-flex items-center space-x-2 text-gold-300 hover:text-gold-100 font-semibold text-sm underline underline-offset-4"
            >
              <span>Read Full Spiritual Experiences Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - VEDIC HOSPITALITY */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-saffron-700 bg-saffron-100/70 px-3 py-1 rounded-full mb-3 border border-saffron-300/40">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Authentic Pilgrim Trust</span>
            </div>
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-maroon-900 tracking-tight leading-tight">
              Why Devotees Trust <br /> Make You Kashi Trip
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-4 leading-relaxed">
              We understand that a pilgrimage is not a vacation—it is a sacred vow. Our founders and Vedic guides are native to Varanasi with deep roots in temple traditions.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                  <Sparkles className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-base text-maroon-900">
                    VIP Sugam Darshan Coordination
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Avoid endless queues with organized darshan slots and specialized escort for senior citizens and families.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                  <HeartHandshake className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-base text-maroon-900">
                    Authentic Vedic Purohits & Shastri Guides
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Perform Rudrabhishek, Tarpan, or Pind Daan with verified Tirth Purohits with transparent pooja samagri.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                  <CheckCircle className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-base text-maroon-900">
                    Pure Satvik Dining & Clean Sanitized AC Cabs
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Strict onion-garlic free Satvik meals upon request, clean hotels close to temples, and dedicated chauffeurs.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                onClick={() => setInquiryModalOpen(true)}
                className="bg-maroon-700 hover:bg-maroon-800 text-gold-200 px-6 py-3 rounded-xl font-semibold text-sm shadow-md transition-colors"
              >
                Plan a Custom Family Yatra
              </button>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-gold-300/80">
              <img
                src="/images/varanasi.jpg"
                alt="Ganga Aarti and Sacred Ghats in Varanasi"
                onError={(e) => {
                  e.currentTarget.src = '/images/assi-ghat-ganga-aarti.jpg';
                }}
                className="w-full h-[450px] object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-maroon-900 text-cream-100 p-5 rounded-2xl shadow-xl border-2 border-gold-400 max-w-xs hidden sm:block">
              <p className="font-playfair font-bold text-lg text-gold-300">Har Har Mahadev</p>
              <p className="text-xs text-stone-300 mt-1">
                "Kashi does not hold buildings; it holds the cosmic breath of Lord Shiva."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK INQUIRY CALL-TO-ACTION */}
      <section className="bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-950 py-14 border-y-2 border-gold-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream-100 space-y-6">
          <h3 className="font-playfair font-bold text-3xl sm:text-4xl text-gold-200">
            Have Questions About Temple Darshans or Dates?
          </h3>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto">
            Our Varanasi temple coordinators are available 24/7 to help you book VIP Darshan slots, boat rides, or custom multi-city pilgrimage circuits.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setInquiryModalOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-maroon-950 font-bold px-8 py-3.5 rounded-full shadow-lg text-sm transition-all"
            >
              Request Free Yatra Consultation
            </button>
            <a
              href="tel:+9163911 23302"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-cream-100 border border-gold-400/50 px-8 py-3.5 rounded-full font-semibold text-sm transition-all"
            >
              Call +91 63911 23302
            </a>
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        defaultPackageName="General Yatra Consultation"
      />
    </div>
  );
}

