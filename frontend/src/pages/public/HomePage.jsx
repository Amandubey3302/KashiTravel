import React, { useState, useEffect, useCallback } from 'react';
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
} from 'lucide-react';
import client from '../../api/client';
import usePackageAvailability from '../../api/usePackageAvailability';
import PackageCard from '../../components/common/PackageCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import InquiryModal from '../../components/common/InquiryModal';
import LatestGuides from '../../components/blog/LatestGuides';
import { getResponsiveImageSrcSet } from '../../utils/imageHelper';

export default function HomePage() {
  const [featuredPackages, setFeaturedPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [packageError, setPackageError] = useState(false);
  const [packageRetry, setPackageRetry] = useState(0);
  const [searchDestination, setSearchDestination] = useState('');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const navigate = useNavigate();

  const showPackageError = useCallback(() => {
    setFeaturedPackages([]);
    setPackageError(true);
  }, []);
  usePackageAvailability(!loading && featuredPackages.length > 0, showPackageError);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFeaturedPackages() {
      setLoading(true);
      setPackageError(false);
      try {
        const { data } = await client.get('/packages', {
          params: { featured: true },
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (!Array.isArray(data?.packages)) throw new Error('Invalid package response');
        setFeaturedPackages(data.packages);
      } catch (requestError) {
        if (controller.signal.aborted) return;
        if (requestError?.code === 'ECONNABORTED') {
          setPackageError(true);
        } else {
          showPackageError();
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadFeaturedPackages();
    return () => controller.abort();
  }, [packageRetry, showPackageError]);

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
      title: 'Ganga Aarti at Dashashwamedh',
      description: 'Learn about the evening Ganga Aarti at Dashashwamedh Ghat and check current viewing and riverfront arrangements before your visit.',
      image: '/images/assi-ghat-ganga-aarti-480.webp',
      tag: 'Sacred Ritual'
    },
    {
      title: 'Sunrise Boat Ride on the Ganga',
      description: 'See Varanasi’s riverfront from the water. Confirm the departure point, timing and boat arrangements for your travel date.',
      image: '/images/assi-ghat-800.webp',
      tag: 'Dawn Awakening'
    },
    {
      title: 'Shri Kashi Vishwanath Temple Darshan',
      description: 'Plan a temple visit and check current darshan arrangements before travelling to the Kashi Vishwanath corridor.',
      image: '/images/vishwanath-temple-480.webp',
      tag: 'Temple Visit'
    },
    {
      title: 'Shri Ram Mandir in Ayodhya',
      description: 'Plan an Ayodhya temple visit and check current visitor guidance before travelling.',
      image: '/images/ayodhya-ram-mandir-800.webp',
      tag: 'Ramayana Circuit'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Real Spiritual HD Background Image */}
        <picture className="absolute inset-0 w-full h-full">
          <source
            type="image/avif"
            srcSet="/images/homebg-800.avif 800w, /images/homebg-1600.avif 1600w"
            sizes="100vw"
          />
          <img
            src="/images/homebg-1600.webp"
            srcSet="/images/homebg-800.webp 800w, /images/homebg-1600.webp 1600w"
            sizes="100vw"
            alt="Kashi Vishwanath temple and ghats of Varanasi pilgrimage landscape"
            width="1600"
            height="1067"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        {/* Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-maroon-950/70 to-black/40" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream-100 py-16">
          {/* Sacred Pill Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-maroon-800/80 to-saffron-700/80 border border-gold-400/50 backdrop-blur-md px-4 py-1.5 rounded-full text-gold-300 text-xs sm:text-sm font-semibold mb-6 shadow-lg animate-fade-in">
            <Sparkles className="w-4 h-4 text-gold-300 animate-spin [animation-duration:6s]" />
            <span>ॐ नमः शिवाय • Kashi Pilgrimage Planning</span>
          </div>

          {/* Heading */}
          <h1 className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-6 drop-shadow-md">
            Kashi Vishwanath Darshan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-saffron-400">
              &amp; Varanasi Tours
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-stone-200 font-light leading-relaxed mb-10 drop-shadow">
            Plan a Varanasi pilgrimage around Kashi Vishwanath darshan, Ganga Aarti and the historic ghats. Browse available itineraries for Ayodhya, Prayagraj and other destinations.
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
                aria-label="Search yatras by destination"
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
              <p className="font-playfair text-lg sm:text-xl font-bold text-gold-400">Kashi</p>
              <p className="text-stone-300">Temple Visits</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-lg sm:text-xl font-bold text-gold-400">Varanasi</p>
              <p className="text-stone-300">Ghats &amp; Aarti</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-lg sm:text-xl font-bold text-gold-400">Yatra</p>
              <p className="text-stone-300">Multi-city Routes</p>
            </div>
            <div className="bg-black/40 backdrop-blur-xs p-3 rounded-xl border border-gold-500/20">
              <p className="font-playfair text-lg sm:text-xl font-bold text-gold-400">Custom</p>
              <p className="text-stone-300">Itinerary Planning</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED YATRA PACKAGES (FETCHED FROM BACKEND API) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-saffron-800 bg-saffron-100/70 px-3 py-1 rounded-full mb-3 border border-saffron-300/40">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Divine Circuits</span>
          </div>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-maroon-900 tracking-tight">
            Featured Sacred Yatra Packages
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3">
            Browse featured itineraries by destination, duration and listed inclusions, then open a package page to review its details.
          </p>
        </div>

        {/* Dynamic packages list */}
        {loading ? (
          <LoadingSpinner text="Fetching Featured Pilgrimages from Kashi Desk..." />
        ) : packageError ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-gold-200 max-w-md mx-auto shadow-sm">
            <p role="status" className="text-sm text-stone-700 mb-4">Unable to load featured packages.</p>
            <button
              type="button"
              onClick={() => setPackageRetry((count) => count + 1)}
              className="bg-maroon-700 text-gold-200 px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              Try again
            </button>
          </div>
        ) : featuredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-gold-200 max-w-md mx-auto shadow-sm">
            <p className="font-playfair text-xl text-maroon-900 font-bold mb-2">No Featured Packages Found</p>
            <p className="text-sm text-stone-500 mb-4">Browse the full list of pilgrimage itineraries.</p>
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
            <span>Browse Kashi Trip Packages</span>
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
                    srcSet={getResponsiveImageSrcSet(exp.image)}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    alt={`${exp.title} - ${exp.tag}`}
                    width="480"
                    height="360"
                    loading="lazy"
                    decoding="async"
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
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-saffron-800 bg-saffron-100/70 px-3 py-1 rounded-full mb-3 border border-saffron-300/40">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Kashi Yatra Planning</span>
            </div>
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-maroon-900 tracking-tight leading-tight">
              Kashi Trip Details <br /> Before You Book
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-4 leading-relaxed">
              Plan a Kashi pilgrimage around the places and experiences that matter to you. Review each package itinerary for its route, duration, pickup details and inclusions before making a booking request.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                  <Sparkles className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-base text-maroon-900">
                    Kashi Vishwanath Darshan Planning
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Darshan arrangements and temple access can change. Check current temple guidance and confirm what is included in your selected itinerary.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                  <HeartHandshake className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-base text-maroon-900">
                    Rituals &amp; Local Experiences
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Explore the experiences listed for each package, including temple visits, riverfront activities and rituals where specified.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                  <CheckCircle className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h3 className="font-playfair font-bold text-base text-maroon-900">
                    Itinerary Details Before You Book
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Review package inclusions and exclusions, travel dates, pickup and drop details, and listed accommodation before sending a request.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setInquiryModalOpen(true)}
                className="bg-maroon-700 hover:bg-maroon-800 text-gold-200 px-6 py-3 rounded-xl font-semibold text-sm shadow-md transition-colors"
              >
                Plan a Custom Yatra
              </button>
              <Link to="/guide" className="text-sm font-semibold text-maroon-800 underline underline-offset-4">
                Read the Kashi darshan guide
              </Link>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-gold-300/80">
              <img
                src="/images/varanasi-800.webp"
                srcSet={getResponsiveImageSrcSet('/images/varanasi-800.webp')}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Ganga Aarti and Sacred Ghats in Varanasi"
                width="480"
                height="270"
                loading="lazy"
                decoding="async"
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
      <LatestGuides />
      <section className="bg-gradient-to-r from-maroon-900 via-maroon-800 to-maroon-950 py-14 border-y-2 border-gold-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream-100 space-y-6">
          <h3 className="font-playfair font-bold text-3xl sm:text-4xl text-gold-200">
            Have Questions About Temple Darshans or Dates?
          </h3>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto">
            Ask about Kashi Vishwanath darshan planning, Ganga Aarti experiences, pickup details, or a custom multi-city itinerary.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setInquiryModalOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-maroon-950 font-bold px-8 py-3.5 rounded-full shadow-lg text-sm transition-all"
            >
              Ask About Your Yatra
            </button>
            <a
              href="tel:+916391123302"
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

