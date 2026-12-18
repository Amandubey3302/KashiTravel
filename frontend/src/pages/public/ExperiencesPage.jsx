import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Compass, Flame, Sunrise, HeartHandshake, Eye, ArrowRight } from 'lucide-react';
import { getResponsiveImageSrcSet } from '../../utils/imageHelper';

export default function ExperiencesPage() {
  const experiences = [
    {
      title: 'Dashashwamedh Ganga Aarti',
      tagline: 'An evening ritual on the Varanasi riverfront',
      image: '/images/assi-ghat-ganga-aarti-480.webp',
      description: 'The Ganga Aarti at Dashashwamedh Ghat is one of Varanasi’s best-known riverfront rituals. Visitors can experience the ceremony from the ghat or explore viewing options listed in a selected itinerary.',
      highlights: ['Check current access and viewing arrangements before your visit', 'Review the package itinerary for any listed boat experience', 'Follow local guidance and be respectful during the ceremony']
    },
    {
      title: 'Sunrise Boat Ride on the Ganga',
      tagline: 'See the riverfront from the water',
      image: '/images/assi-ghat-800.webp',
      description: 'A boat ride on the Ganga offers a different view of Varanasi’s ghats and daily riverfront life. Departure time, boat type and route depend on the arrangement available for your visit.',
      highlights: ['Confirm departure point and timing before travel', 'Check whether a boat ride is included in your chosen package', 'Allow for local conditions and schedule changes']
    },
    {
      title: 'Kashi Vishwanath Temple Darshan',
      tagline: 'A central stop on many Kashi pilgrimages',
      image: '/images/vishwanath-temple-480.webp',
      description: 'Shri Kashi Vishwanath Temple is an important destination for visitors to Varanasi. Darshan procedures, entry arrangements and available services can change, so check current temple guidance before setting out.',
      highlights: ['Check current temple notices and entry requirements', 'Review any darshan assistance stated in your package', 'Keep your visit plan flexible for local procedures']
    },
    {
      title: 'Sarnath Deer Park & Dhamek Stupa',
      tagline: 'A historic Buddhist site near Varanasi',
      image: '/images/varanasi-800.webp',
      description: 'Sarnath is a historic Buddhist site associated with the Buddha’s first teaching. Visitors can explore the Dhamek Stupa and other local heritage sites; check current opening information before planning a visit.',
      highlights: ['Check current opening information for sites and museum', 'Allow time for the heritage areas you plan to visit', 'Review whether Sarnath is included in your package itinerary']
    },
    {
      title: 'Manikarnika & Harishchandra Ghats',
      tagline: 'Historic riverfront places in Varanasi',
      image: '/images/manikarnikaghat-800.webp',
      description: 'Manikarnika and Harishchandra are working cremation ghats with deep religious significance. Visitors should observe local customs, avoid intrusive photography and follow guidance from people at the site.',
      highlights: ['Approach the area with sensitivity and respect', 'Follow local instructions and restrictions', 'Do not photograph people or ceremonies without permission']
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 rounded-3xl p-8 sm:p-14 text-cream-100 shadow-2xl border-2 border-gold-400 relative overflow-hidden">
          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sacred Living Traditions</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Varanasi Spiritual Experiences
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-4 leading-relaxed">
              Explore Kashi Vishwanath darshan, Ganga Aarti in Varanasi, a boat ride on the Ganga and a visit to Sarnath. Check current local guidance and each package itinerary for available arrangements.
            </p>
          </div>
        </div>
      </div>

      {/* Experiences Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200 ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image (5 cols) */}
            <div className={`lg:col-span-5 h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-md border border-gold-300 ${
              idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
            }`}>
              <img
                src={exp.image}
                srcSet={getResponsiveImageSrcSet(exp.image)}
                sizes="(min-width: 1024px) 42vw, 100vw"
                alt={`${exp.title} - ${exp.tagline}`}
                width="480"
                height="360"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = '/images/assi-ghat-ganga-aarti-480.webp';
                }}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Description & Points (7 cols) */}
            <div className={`lg:col-span-7 space-y-4 ${
              idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
            }`}>
              <div className="inline-flex items-center space-x-2 text-gold-700 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-gold-600" />
                <span>{exp.tagline}</span>
              </div>
              <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
                {exp.title}
              </h2>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                {exp.description}
              </p>

              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  What to Check Before You Go:
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-stone-600">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="text-gold-600 font-bold">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  to="/packages"
                  className="inline-flex items-center space-x-2 bg-maroon-800 hover:bg-maroon-900 text-gold-200 px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>Browse packages with this experience</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

