import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight, Star, Sparkles } from 'lucide-react';
import { getPackageImage, getPackageImageAlt, getResponsiveImageSrcSet, FALLBACK_IMAGE } from '../../utils/imageHelper';

export default function PackageCard({ pkg }) {
  if (!pkg) return null;

  // Use destination-based local image with fallback to assi-ghat-ganga-aarti.jpg
  const coverImage = getPackageImage(pkg, 0);
  const packageUrl = "/packages/" + pkg.slug;
  const packageText = [pkg.name, pkg.slug, pkg.overview, pkg.tagline, ...(pkg.highlights ?? [])].join(' ').toLowerCase();
  const categoryLabel = pkg.category?.toLowerCase().includes('pind daan') && !packageText.includes('pind daan')
    ? pkg.category.replace(/\s*&\s*Pind Daan/i, '').trim() || pkg.type || 'Spiritual'
    : pkg.category || 'Spiritual';

  // Format currency
  const priceValue = typeof pkg.price === 'number'
    ? pkg.price
    : (pkg.price?.standard ?? pkg.price?.budget);
  const formattedPrice = Number.isFinite(priceValue) ? new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(priceValue) : null;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gold-200/70 flex flex-col group h-full">
      {/* Image container */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={coverImage}
          srcSet={getResponsiveImageSrcSet(coverImage)}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          alt={getPackageImageAlt(coverImage, pkg.name || 'Pilgrimage package')}
          width="480"
          height="360"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-transparent to-black/20" />

        {/* Featured pill */}
        {pkg.featured && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-saffron-500 to-gold-500 text-maroon-950 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center space-x-1">
            <Sparkles className="w-3 h-3" />
            <span>Featured Yatra</span>
          </div>
        )}

        {/* Category Pill */}
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-gold-300 border border-gold-400/40 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
          {categoryLabel}
        </div>

        {/* Duration badge at bottom left of image */}
        <div className="absolute bottom-3 left-3 bg-maroon-900/90 backdrop-blur-xs text-cream-100 text-xs px-2.5 py-1 rounded-md font-medium flex items-center space-x-1.5 border border-gold-500/30">
          <Clock className="w-3.5 h-3.5 text-gold-400" />
          <span>{pkg.duration}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Destinations */}
          {pkg.destinations && pkg.destinations.length > 0 && (
            <div className="flex items-center space-x-1 text-xs text-gold-800 font-medium mb-1.5 flex-wrap">
              <MapPin className="w-3.5 h-3.5 text-saffron-600 shrink-0 inline mr-1" />
              <span>{pkg.destinations.slice(0, 3).join(' • ')}</span>
              {pkg.destinations.length > 3 && (
                <span className="text-stone-500 text-[10px]">+{pkg.destinations.length - 3} more</span>
              )}
            </div>
          )}

          {/* Package Name */}
          <h3 className="font-playfair font-bold text-lg sm:text-xl text-maroon-900 group-hover:text-maroon-700 transition-colors line-clamp-2">
            <Link to={packageUrl} className="hover:underline">{pkg.name}</Link>
          </h3>

          {/* Tagline / Overview snippet */}
          <p className="text-stone-600 text-xs sm:text-sm mt-1.5 line-clamp-2 leading-relaxed">
            {pkg.tagline || pkg.overview || 'Review the destinations, itinerary and package details.'}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="pt-4 border-t border-gold-100 flex items-center justify-between">
          <div className="flex items-baseline space-x-1">
            <span className="text-xl sm:text-2xl font-bold font-playfair text-maroon-900">
              {formattedPrice || 'Price unavailable'}
            </span>
            {formattedPrice && <span className="text-xs text-stone-500 font-normal">/ person</span>}
          </div>

          <Link
            to={packageUrl}
            className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-maroon-950 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
          >
            <span>View Yatra</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

