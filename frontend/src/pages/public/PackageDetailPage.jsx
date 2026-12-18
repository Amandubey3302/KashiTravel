import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Check,
  X as CloseIcon,
  Sparkles,
  ShieldCheck,
  Calendar,
  Users,
  Send,
  Phone,
  Mail,
  User,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Heart
} from 'lucide-react';
import client from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getPackageGalleryImages, getPackageImageAlt, getResponsiveImageSrcSet, FALLBACK_IMAGE } from '../../utils/imageHelper';
import PageSeo from '../../components/common/PageSeo';
import { getPackageDetailSeo } from '../../seo';

const missingPackageSeo = {
  title: 'Yatra Package Not Found | Make You Kashi Trip',
  description: 'This yatra package is unavailable. Browse the current pilgrimage packages and itineraries.',
  robots: 'noindex, follow',
};

const unavailablePackageSeo = {
  title: 'Yatra Package Temporarily Unavailable | Make You Kashi Trip',
  description: 'The yatra itinerary could not be loaded. Please try again.',
};

export default function PackageDetailPage() {
  const { slug } = useParams();
  return <PackageDetails key={slug} slug={slug} />;
}

function PackageDetails({ slug }) {
  const [result, setResult] = useState({ status: 'loading' });
  const [retryCount, setRetryCount] = useState(0);
  const { status, pkg } = result;
  const images = useMemo(() => getPackageGalleryImages(pkg), [pkg]);
  const seo = useMemo(() => (pkg
    ? getPackageDetailSeo(pkg, images[0], getPackageImageAlt(images[0], pkg.name))
    : undefined), [pkg, images]);

  // Selected Image
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Accordion for Itinerary
  const [expandedDay, setExpandedDay] = useState(1);

  // Booking Form State
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDateFrom: '',
    travelDateTo: '',
    guests: 2,
    guestType: 'Family / Group',
    specialRequests: ''
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingSuccessModal, setBookingSuccessModal] = useState(null);
  const [bookingError, setBookingError] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPackageDetail() {
      try {
        const { data } = await client.get('/packages/' + encodeURIComponent(slug), { signal: controller.signal });
        if (controller.signal.aborted) return;
        setResult(data.package ? { status: 'ready', pkg: data.package } : { status: 'error' });
      } catch (error) {
        if (controller.signal.aborted) return;
        setResult({ status: error.response?.status === 404 ? 'missing' : 'error' });
      }
    }

    fetchPackageDetail();
    return () => controller.abort();
  }, [slug, retryCount]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#FAF7F2] py-20">
        <LoadingSpinner text="Retrieving Sacred Itinerary Details..." />
      </div>
    );
  }

  if (status !== 'ready') {
    const isMissing = status === 'missing';
    return (
      <div className="min-h-screen bg-[#FAF7F2] py-20 px-4">
        <PageSeo seo={isMissing ? missingPackageSeo : unavailablePackageSeo} />
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 text-center border border-red-200 shadow-sm">
          <h1 className="text-red-700 font-bold font-playfair text-xl mb-3">
            {isMissing ? 'Yatra Package Not Found' : 'Unable to Load This Yatra'}
          </h1>
          <p className="text-stone-500 text-sm mb-6">
            {isMissing ? 'This itinerary may have moved or been removed.' : 'Please try loading the itinerary again.'}
          </p>
          {!isMissing && (
            <button
              type="button"
              onClick={() => {
                setResult({ status: 'loading' });
                setRetryCount((count) => count + 1);
              }}
              className="block mx-auto mb-4 text-maroon-800 underline"
            >
              Try again
            </button>
          )}
          <Link
            to="/packages"
            className="inline-flex items-center space-x-2 bg-maroon-700 text-gold-200 px-6 py-2.5 rounded-xl text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Packages</span>
          </Link>
        </div>
      </div>
    );
  }

  // Price calculations
  const priceValue = typeof pkg.price === 'number'
    ? pkg.price
    : (pkg.price?.standard ?? pkg.price?.budget);
  const pricePerPerson = Number.isFinite(priceValue) ? priceValue : null;
  const packageText = [pkg.name, pkg.slug, pkg.overview, pkg.tagline, ...(pkg.highlights ?? [])].join(' ').toLowerCase();
  const categoryLabel = pkg.category?.toLowerCase().includes('pind daan') && !packageText.includes('pind daan')
    ? pkg.category.replace(/\s*&\s*Pind Daan/i, '').trim() || pkg.type || 'Spiritual'
    : pkg.category;
  const guestCount = Math.max(1, parseInt(bookingData.guests, 10) || 1);
  const totalPrice = pricePerPerson === null ? null : pricePerPerson * guestCount;

  const formattedPricePerPerson = pricePerPerson === null ? null : new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(pricePerPerson);

  const formattedTotalPrice = totalPrice === null ? null : new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(totalPrice);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError('');
    if (pricePerPerson === null) {
      setBookingError('Pricing is not available for this package right now. Please contact us for details.');
      return;
    }
    const errors = {};

    // Name validation
    if (!bookingData.name.trim()) {
      errors.name = 'Please enter your full name.';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!bookingData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!emailRegex.test(bookingData.email.trim())) {
      errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    // Phone validation: exactly 10 digits
    const cleanPhone = bookingData.phone.trim().replace(/\D/g, '');
    if (!cleanPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!/^[0-9]{10}$/.test(cleanPhone)) {
      errors.phone = 'Phone number must be exactly 10 digits.';
    }

    // Travel Dates validation
    if (!bookingData.travelDateFrom) {
      errors.travelDateFrom = 'Please select travel start date.';
    } else if (bookingData.travelDateFrom < todayStr) {
      errors.travelDateFrom = 'Start date cannot be in the past.';
    }

    if (!bookingData.travelDateTo) {
      errors.travelDateTo = 'Please select travel end date.';
    } else if (bookingData.travelDateFrom && bookingData.travelDateTo < bookingData.travelDateFrom) {
      errors.travelDateTo = 'End date must be on or after start date.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmittingBooking(true);

    try {
      const payload = {
        packageId: pkg._id,
        packageName: pkg.name,
        name: bookingData.name.trim(),
        email: bookingData.email.trim().toLowerCase(),
        phone: cleanPhone,
        travelDateFrom: bookingData.travelDateFrom,
        travelDateTo: bookingData.travelDateTo,
        guests: guestCount,
        guestType: bookingData.guestType,
        pricePerPerson,
        totalPrice,
        specialRequests: bookingData.specialRequests
      };

      const res = await client.post('/bookings', payload);
      if (res.data && res.data.booking) {
        setBookingSuccessModal(res.data.booking);
        // Reset form
        setBookingData({
          name: '',
          email: '',
          phone: '',
          travelDateFrom: '',
          travelDateTo: '',
          guests: 2,
          guestType: 'Family / Group',
          specialRequests: ''
        });
      }
    } catch (err) {
      console.error('Booking failed:', err);
      setBookingError(
        err.response?.data?.message || 'Unable to submit booking request. Please check required fields or call our desk.'
      );
    } finally {
      setSubmittingBooking(false);
    }
  };

  const activeImage = images[activeImageIndex] || FALLBACK_IMAGE;
  const packageRoute = pkg.destinations?.join(' – ') || pkg.name;
  const packageDuration = pkg.duration?.trim();

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8 sm:py-12">
      <PageSeo seo={seo} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-stone-500 font-medium">
          <ol className="flex items-center gap-2">
            <li><Link to="/" className="hover:text-maroon-800">Home</Link></li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <Link to="/packages" className="hover:text-maroon-800">Yatra Packages</Link>
            </li>
            <li aria-current="page" className="flex min-w-0 items-center gap-2 text-maroon-900 font-semibold">
              <span aria-hidden="true">/</span>
              <span className="truncate">{pkg.name}</span>
            </li>
          </ol>
        </nav>

        {/* Title Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-maroon-100 text-maroon-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-maroon-300">
              {categoryLabel}
            </span>
            <span className="bg-gold-100 text-gold-900 text-xs font-semibold px-3 py-1 rounded-full border border-gold-300 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-gold-700" />
              <span>{pkg.duration}</span>
            </span>
            {pkg.type && (
              <span className="bg-stone-100 text-stone-700 text-xs font-semibold px-3 py-1 rounded-full border border-stone-200">
                {pkg.type}
              </span>
            )}
          </div>

          <h1 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-maroon-950 tracking-tight leading-tight">
            {seo?.heading ?? pkg.name}
          </h1>

          {seo?.intro && (
            <p className="text-stone-700 text-sm sm:text-base mt-3 leading-relaxed max-w-4xl">
              {seo.intro}
            </p>
          )}

          {pkg.tagline && (
            <p className="text-stone-600 text-base sm:text-lg mt-2 font-light italic">
              "{pkg.tagline}"
            </p>
          )}

          {seo?.guideLink && (
            <Link
              to="/guide"
              className="inline-block mt-3 text-sm font-semibold text-maroon-800 underline underline-offset-4"
            >
              Read the Kashi Vishwanath Sugam Darshan booking guide
            </Link>
          )}

          {/* Destinations Strip */}
          <div className="flex items-center space-x-2 text-sm text-gold-800 font-medium mt-3">
            <MapPin className="w-4 h-4 text-saffron-600 shrink-0" />
            <span>Destinations Covered: <strong className="text-stone-800 font-semibold">{pkg.destinations?.join(' • ')}</strong></span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-12 space-y-3">
          <div className="h-72 sm:h-96 md:h-[480px] rounded-3xl overflow-hidden shadow-xl border-2 border-gold-300/60 relative">
            <img
              src={activeImage}
              srcSet={getResponsiveImageSrcSet(activeImage)}
              sizes="100vw"
              alt={getPackageImageAlt(activeImage, pkg.name)}
              width="1200"
              height="800"
              fetchPriority="high"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />
          </div>

          {/* Image Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  aria-pressed={activeImageIndex === idx}
                  aria-label={getPackageImageAlt(img, pkg.name) + ", photo " + (idx + 1)}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-maroon-700 ring-2 ring-gold-400 scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    srcSet={getResponsiveImageSrcSet(img)}
                    sizes="96px"
                    alt=""
                    width="160"
                    height="120"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Layout: Left Details vs Right Sticky Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT 2 COLUMNS: Overview, Highlights, Itinerary, Included/Excluded */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
              <h2 className="font-playfair font-bold text-2xl text-maroon-900 mb-4 border-b border-gold-100 pb-3 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-gold-600" />
                <span>Sacred Yatra Overview</span>
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mb-4">
                Review the {packageDuration ? packageDuration + ' ' : ''}itinerary for {packageRoute}, including the day-by-day plan and listed inclusions. Check pickup details and the package price before sending a booking request.
              </p>
              <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
                {pkg.overview || 'Review the destinations, itinerary and package details below before sending a booking request.'}
              </p>

              {seo?.faq && (
                <div className="mt-5 border-t border-gold-100 pt-4">
                  <h3 className="font-semibold text-maroon-900 mb-2">
                    Is a Varanasi to Ayodhya one day tour package available?
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{seo.faq}</p>
                </div>
              )}

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gold-100 text-xs sm:text-sm">
                {pkg.pickupDrop && (
                  <div className="bg-cream-100 p-3.5 rounded-xl border border-gold-200">
                    <span className="text-stone-500 block text-[11px] uppercase font-semibold">Pickup & Drop</span>
                    <span className="font-medium text-maroon-950 mt-0.5 block">{pkg.pickupDrop}</span>
                  </div>
                )}
                {pkg.bestTimeToVisit && (
                  <div className="bg-cream-100 p-3.5 rounded-xl border border-gold-200">
                    <span className="text-stone-500 block text-[11px] uppercase font-semibold">Best Time To Travel</span>
                    <span className="font-medium text-maroon-950 mt-0.5 block">{pkg.bestTimeToVisit}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Highlights */}
            {pkg.highlights && pkg.highlights.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
                <h2 className="font-playfair font-bold text-2xl text-maroon-900 mb-5 border-b border-gold-100 pb-3">
                  Sacred Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-gold-50/60 border border-gold-200/60">
                      <Sparkles className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-stone-800 font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Day-Wise Itinerary Accordion */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
              <h2 className="font-playfair font-bold text-2xl text-maroon-900 mb-6 border-b border-gold-100 pb-3">
                Day-by-Day {packageDuration ? packageDuration + ' ' : ''}{packageRoute} Itinerary
              </h2>

              <div className="space-y-4">
                {pkg.itinerary && pkg.itinerary.length > 0 ? (
                  pkg.itinerary.map((dayItem) => {
                    const isOpen = expandedDay === dayItem.day;
                    const panelId = "itinerary-day-" + dayItem.day;
                    return (
                      <div
                        key={dayItem.day}
                        className={`rounded-2xl border transition-all ${
                          isOpen
                            ? 'border-gold-400 bg-gold-50/30 shadow-xs'
                            : 'border-stone-200 bg-white hover:border-gold-300'
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setExpandedDay(isOpen ? null : dayItem.day)}
                          className="w-full text-left p-4 sm:p-5 flex items-center justify-between"
                        >
                          <div className="flex items-center space-x-3 pr-2">
                            <span className="w-8 h-8 rounded-full bg-maroon-800 text-gold-200 flex items-center justify-center font-bold text-xs shrink-0 font-playfair">
                              D{dayItem.day}
                            </span>
                            <span className="font-playfair font-bold text-base sm:text-lg text-maroon-950">
                              Day {dayItem.day}: {dayItem.title}
                            </span>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-gold-600 shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                          )}
                        </button>

                        <div id={panelId} hidden={!isOpen} className="px-5 pb-5 pt-1 border-t border-gold-200/50 space-y-3">
                          <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                            {dayItem.description}
                          </p>

                          {dayItem.activities && dayItem.activities.length > 0 && (
                            <div className="pt-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-gold-800 block mb-1.5">
                                Included Experiences:
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {dayItem.activities.map((act, i) => (
                                  <span
                                    key={i}
                                    className="text-xs bg-white border border-gold-300/80 text-stone-700 px-2.5 py-1 rounded-md"
                                  >
                                    ✓ {act}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-stone-500 text-sm">Full itinerary details will be provided by your coordinator.</p>
                )}
              </div>
            </div>

            {/* Inclusions and Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inclusions */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-emerald-200">
                <h3 className="font-playfair font-bold text-xl text-emerald-900 mb-4 pb-2 border-b border-emerald-100 flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>What's Included</span>
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
                  {pkg.included?.map((inc, i) => (
                    <li key={i} className="flex items-start space-x-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-rose-200">
                <h3 className="font-playfair font-bold text-xl text-rose-900 mb-4 pb-2 border-b border-rose-100 flex items-center space-x-2">
                  <CloseIcon className="w-5 h-5 text-rose-600" />
                  <span>What's Excluded</span>
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
                  {pkg.excluded?.map((exc, i) => (
                    <li key={i} className="flex items-start space-x-2.5">
                      <CloseIcon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-3xl p-6 sm:p-7 shadow-xl border-2 border-gold-400">
              <div className="border-b border-gold-200 pb-4 mb-5">
                <div className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gold-700 uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                  <span>Book This Yatra</span>
                </div>
                <h3 className="font-playfair font-bold text-2xl text-maroon-900">
                  Reserve Your Pilgrimage
                </h3>
              </div>

              {/* Live Price Calculation Display */}
              <div className="bg-cream-100 p-4 rounded-2xl border border-gold-300 mb-6 space-y-2">
                {pricePerPerson === null ? (
                  <p className="text-sm font-semibold text-maroon-900">
                    Contact us for package pricing.
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-xs text-stone-600">
                      <span>Price per pilgrim:</span>
                      <span className="font-semibold text-stone-900">{formattedPricePerPerson}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-stone-600">
                      <span>Number of pilgrims:</span>
                      <span className="font-semibold text-stone-900">{guestCount}</span>
                    </div>
                    <div className="pt-2 border-t border-gold-300/80 flex items-baseline justify-between">
                      <span className="font-playfair font-bold text-sm text-maroon-900">Total Yatra Amount:</span>
                      <span className="font-playfair font-bold text-2xl text-maroon-900">
                        {formattedTotalPrice}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* The Booking Form */}
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                {bookingError && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                    {bookingError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Primary Pilgrim Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={bookingData.name}
                      onChange={(e) => {
                        setBookingData({ ...bookingData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
                      }}
                      placeholder="e.g. Suresh Kumar Gupta"
                      className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none ${
                        fieldErrors.name ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                      }`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Phone / WhatsApp (10 digits) *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={bookingData.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setBookingData({ ...bookingData, phone: val });
                          if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: '' });
                        }}
                        placeholder="9876543210"
                        className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none ${
                          fieldErrors.phone ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {fieldErrors.phone && (
                      <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        required
                        value={bookingData.email}
                        onChange={(e) => {
                          setBookingData({ ...bookingData, email: e.target.value });
                          if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                        }}
                        placeholder="suresh@example.com"
                        className={`w-full pl-9 pr-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none ${
                          fieldErrors.email ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Travel From *
                    </label>
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={bookingData.travelDateFrom}
                      onChange={(e) => {
                        const newFrom = e.target.value;
                        setBookingData({
                          ...bookingData,
                          travelDateFrom: newFrom,
                          // If travelDateTo is earlier than new from date, adjust it
                          travelDateTo: bookingData.travelDateTo && bookingData.travelDateTo < newFrom ? newFrom : bookingData.travelDateTo
                        });
                        if (fieldErrors.travelDateFrom) setFieldErrors({ ...fieldErrors, travelDateFrom: '' });
                      }}
                      className={`w-full px-2 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none ${
                        fieldErrors.travelDateFrom ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                      }`}
                    />
                    {fieldErrors.travelDateFrom && (
                      <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.travelDateFrom}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Travel To *
                    </label>
                    <input
                      type="date"
                      required
                      min={bookingData.travelDateFrom || todayStr}
                      value={bookingData.travelDateTo}
                      onChange={(e) => {
                        setBookingData({ ...bookingData, travelDateTo: e.target.value });
                        if (fieldErrors.travelDateTo) setFieldErrors({ ...fieldErrors, travelDateTo: '' });
                      }}
                      className={`w-full px-2 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none ${
                        fieldErrors.travelDateTo ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                      }`}
                    />
                    {fieldErrors.travelDateTo && (
                      <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.travelDateTo}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      No. of Pilgrims *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      required
                      value={bookingData.guests}
                      onChange={(e) => setBookingData({ ...bookingData, guests: e.target.value })}
                      onWheel={(e) => e.target.blur()}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Group Type
                    </label>
                    <select
                      value={bookingData.guestType}
                      onChange={(e) => setBookingData({ ...bookingData, guestType: e.target.value })}
                      className="w-full px-2 py-2 text-xs sm:text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 bg-white"
                    >
                      <option value="Family / Group">Family / Group</option>
                      <option value="Senior Citizens">Senior Citizens</option>
                      <option value="Solo Pilgrim">Solo Pilgrim</option>
                      <option value="Couples">Couples</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Special Puja / Food Requests
                  </label>
                  <textarea
                    rows={2}
                    value={bookingData.specialRequests}
                    onChange={(e) => setBookingData({ ...bookingData, specialRequests: e.target.value })}
                    placeholder="e.g. Jain food, wheelchair support, Mangala aarti booking..."
                    className="w-full p-2.5 text-xs sm:text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingBooking || pricePerPerson === null}
                  className="w-full bg-gradient-to-r from-maroon-700 via-maroon-800 to-maroon-900 hover:from-maroon-800 hover:to-black text-gold-200 font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-75 border border-gold-400/40"
                >
                  {submittingBooking ? (
                    <span>Registering Divine Booking...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-gold-300" />
                      <span>Confirm Yatra Request</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-4 pt-3 border-t border-stone-200 text-center">
                <Link to="/contact" className="text-xs font-semibold text-maroon-800 underline underline-offset-2">
                  Ask about inclusions and booking details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Success Modal */}
      {bookingSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-4 border-gold-400 p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-playfair font-bold text-2xl text-maroon-900">
              हर हर महादेव! Booking Received
            </h3>

            <div className="bg-cream-100 rounded-2xl p-4 border border-gold-300 text-xs text-stone-700 space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-stone-500">Booking Reference:</span>
                <strong className="text-maroon-900 font-mono text-sm">{bookingSuccessModal.bookingId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Yatra Package:</span>
                <span className="font-semibold text-stone-800">{bookingSuccessModal.packageName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Pilgrim Name:</span>
                <span className="font-semibold">{bookingSuccessModal.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Total Amount:</span>
                <span className="font-bold text-maroon-900 text-sm">
                  ₹{bookingSuccessModal.totalPrice?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              A Yatra confirmation slip has been forwarded to <strong>{bookingSuccessModal.email}</strong>. Our chief priest / coordinator will contact you at <strong>{bookingSuccessModal.phone}</strong>.
            </p>

            <button
              onClick={() => setBookingSuccessModal(null)}
              className="w-full bg-maroon-800 hover:bg-maroon-900 text-gold-200 font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              Close Confirmation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

