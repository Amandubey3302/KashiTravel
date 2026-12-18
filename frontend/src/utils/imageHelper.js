// Helper utility for mapping packages and spiritual destinations to local images in /images/

export const FALLBACK_IMAGE = '/images/assi-ghat-ganga-aarti-480.webp';

export const LOCAL_IMAGES = {
  heroGangaAarti: '/images/assi-ghat-ganga-aarti-480.webp',
  assiGhat: '/images/assi-ghat-800.webp',
  varanasi: '/images/varanasi-800.webp',
  vishwanathTemple: '/images/vishwanath-temple-480.webp',
  manikarnikaGhat: '/images/manikarnikaghat-800.webp',
  ayodhyaRamMandir: '/images/ayodhya-ram-mandir-800.webp',
  ujjain: '/images/ujjain-800.webp',
  vindhyachal: '/images/vindhyachal-480.webp',
  vrindavan: '/images/vrindavan-480.webp',
  general: '/images/images.jpg'
};

const OPTIMIZED_LOCAL_IMAGE_PATHS = {
  '/images/assi-ghat-ganga-aarti.jpg': '/images/assi-ghat-ganga-aarti-480.webp',
  '/images/assi-ghat.jpg': '/images/assi-ghat-800.webp',
  '/images/ayodhya-ram-mandir.jpg': '/images/ayodhya-ram-mandir-800.webp',
  '/images/ayodhya-ram-mandir-1600.webp': '/images/ayodhya-ram-mandir-800.webp',
  '/images/manikarnikaghat.jpg': '/images/manikarnikaghat-800.webp',
  '/images/ujjain.jpg': '/images/ujjain-800.webp',
  '/images/varanasi.jpg': '/images/varanasi-800.webp',
  '/images/vishwanath-temple.jpg': '/images/vishwanath-temple-480.webp',
  '/images/vindhyachal.jpg': '/images/vindhyachal-480.webp',
  '/images/vrindavan.webp': '/images/vrindavan-480.webp'
};

export function getResponsiveImageSrcSet(image) {
  const match = image.match(/^(.*)-800\.webp$/);
  return match ? `${match[1]}-480.webp 480w, ${image} 800w` : undefined;
}

const PACKAGE_IMAGE_BY_SLUG = {
  'northeast-india-complete-holiday': '/images/packages/package-northeast-india.webp',
  'nagaland-cultural-exploration': '/images/packages/package-nagaland.webp',
  'assam-wildlife-and-culture-tour': '/images/packages/package-assam.webp',
  'arunachal-pradesh-adventure-tour': '/images/packages/package-arunachal.webp',
  'sikkim-mountain-holiday': '/images/packages/package-sikkim.webp',
  'meghalaya-nature-and-waterfall-tour': '/images/packages/package-meghalaya-waterfall.webp',
  'lakshadweep-island-adventure': '/images/packages/package-lakshadweep-island.webp',
  'lakshadweep-honeymoon-package': '/images/packages/package-lakshadweep-honeymoon.webp',
  'lakshadweep-beach-holiday': '/images/packages/package-lakshadweep-beach.webp',
  'lakshadweep-island-escape': '/images/packages/package-lakshadweep-escape.webp',
  'andaman-scuba-diving-and-beach-holiday': '/images/packages/package-andaman-scuba.webp',
  'andaman-honeymoon-package': '/images/packages/package-andaman-honeymoon.webp',
  'port-blair-and-havelock-island': '/images/packages/package-port-blair.webp',
  'andaman-island-escape': '/images/packages/package-andaman-escape.webp',
  'goa-adventure-and-water-sports': '/images/packages/package-goa-adventure.webp',
  'goa-honeymoon-package': '/images/packages/package-goa-honeymoon.webp',
  'goa-family-vacation': '/images/packages/package-goa-family.webp',
  'goa-beach-holiday': '/images/packages/package-goa-beach.webp',
  'rishikesh-rafting-camp-weekend': '/images/packages/package-rishikesh.webp',
  'meghalaya-living-bridges-trail': '/images/packages/package-meghalaya-bridge.webp',
  'andaman-coral-island-honeymoon': '/images/packages/package-andaman-coral.webp',
  'ladakh-high-passes-expedition': '/images/packages/package-ladakh.webp',
  'kerala-backwaters-munnar-trails': '/images/packages/package-kerala.webp',
  'royal-golden-triangle': '/images/packages/package-golden-triangle.webp'
};

const getDestinationImage = (pkg) => {
  const packageImage = PACKAGE_IMAGE_BY_SLUG[pkg.slug];
  if (packageImage) return packageImage;

  const searchText = `${pkg.name || ''} ${(pkg.destinations || []).join(' ')} ${pkg.category || ''} ${pkg.slug || ''}`.toLowerCase();

  if (searchText.includes('ayodhya') || searchText.includes('ram mandir') || searchText.includes('ramayana') || searchText.includes('ram lalla')) {
    return LOCAL_IMAGES.ayodhyaRamMandir;
  }
  if (searchText.includes('ujjain') || searchText.includes('mahakal') || searchText.includes('omkareshwar')) {
    return LOCAL_IMAGES.ujjain;
  }
  if (searchText.includes('vindhyachal') || searchText.includes('shaktipeeth')) {
    return LOCAL_IMAGES.vindhyachal;
  }
  if (searchText.includes('vrindavan') || searchText.includes('mathura') || searchText.includes('braj')) {
    return LOCAL_IMAGES.vrindavan;
  }
  if (searchText.includes('manikarnika') || searchText.includes('pind daan') || searchText.includes('gaya') || searchText.includes('tarpan') || searchText.includes('moksha')) {
    return LOCAL_IMAGES.manikarnikaGhat;
  }
  if (searchText.includes('rudrabhishek') || searchText.includes('vishwanath corridor') || searchText.includes('swarna')) {
    return LOCAL_IMAGES.vishwanathTemple;
  }
  if (searchText.includes('subah-e-banaras') || searchText.includes('panchkroshi') || searchText.includes('ghats')) {
    return LOCAL_IMAGES.assiGhat;
  }
  if (searchText.includes('sarnath') || searchText.includes('heritage') || searchText.includes('purvanchal')) {
    return LOCAL_IMAGES.varanasi;
  }
  if (searchText.includes('kashi') || searchText.includes('varanasi') || searchText.includes('aarti')) {
    return LOCAL_IMAGES.heroGangaAarti;
  }

  return null;
};

/**
 * Returns a high-definition local spiritual image path based on package destination/category/title
 * @param {Object} pkg
 * @param {number} index
 * @returns {string}
 */
export const getPackageImage = (pkg, index = 0) => {
  if (!pkg) return FALLBACK_IMAGE;

  const destinationImage = index === 0 ? getDestinationImage(pkg) : null;

  // If the package has valid local image paths already configured
  if (pkg.images && Array.isArray(pkg.images) && pkg.images.length > index) {
    const img = pkg.images[index];
    if (img && typeof img === 'string') {
      // If already a local image path
      if (img.startsWith('/images/') || img.startsWith('images/')) {
        const normalizedPath = img.startsWith('/') ? img : `/${img}`;
        const isManagedImage = Object.values(LOCAL_IMAGES).includes(normalizedPath)
          || Object.prototype.hasOwnProperty.call(OPTIMIZED_LOCAL_IMAGE_PATHS, normalizedPath);
        if (destinationImage && isManagedImage) return destinationImage;
        return OPTIMIZED_LOCAL_IMAGE_PATHS[normalizedPath] || normalizedPath;
      }
      return img;
    }
  }

  if (destinationImage) return destinationImage;

  return FALLBACK_IMAGE;
};

/**
 * Returns a list of local images for package detail gallery
 * @param {Object} pkg
 * @returns {string[]}
 */
export const getPackageGalleryImages = (pkg) => {
  if (!pkg) return [FALLBACK_IMAGE];

  const primary = getPackageImage(pkg, 0);
  const gallery = [primary];

  const searchText = `${pkg.name || ''} ${(pkg.destinations || []).join(' ')} ${pkg.category || ''}`.toLowerCase();

  if (searchText.includes('kashi') || searchText.includes('varanasi')) {
    if (!gallery.includes(LOCAL_IMAGES.vishwanathTemple)) gallery.push(LOCAL_IMAGES.vishwanathTemple);
    if (!gallery.includes(LOCAL_IMAGES.assiGhat)) gallery.push(LOCAL_IMAGES.assiGhat);
    if (!gallery.includes(LOCAL_IMAGES.varanasi)) gallery.push(LOCAL_IMAGES.varanasi);
  }
  if (searchText.includes('ayodhya') && !gallery.includes(LOCAL_IMAGES.ayodhyaRamMandir)) {
    gallery.push(LOCAL_IMAGES.ayodhyaRamMandir);
  }
  if (searchText.includes('ujjain') && !gallery.includes(LOCAL_IMAGES.ujjain)) {
    gallery.push(LOCAL_IMAGES.ujjain);
  }
  if (searchText.includes('vindhyachal') && !gallery.includes(LOCAL_IMAGES.vindhyachal)) {
    gallery.push(LOCAL_IMAGES.vindhyachal);
  }
  if (searchText.includes('vrindavan') && !gallery.includes(LOCAL_IMAGES.vrindavan)) {
    gallery.push(LOCAL_IMAGES.vrindavan);
  }
  if (!gallery.includes(LOCAL_IMAGES.heroGangaAarti)) {
    gallery.push(LOCAL_IMAGES.heroGangaAarti);
  }

  return gallery;
};

const imageAltByPath = {
  [LOCAL_IMAGES.heroGangaAarti]: 'Evening Ganga Aarti at Assi Ghat in Varanasi',
  [LOCAL_IMAGES.assiGhat]: 'Assi Ghat on the Ganges in Varanasi',
  [LOCAL_IMAGES.varanasi]: 'Varanasi ghats along the Ganges',
  [LOCAL_IMAGES.vishwanathTemple]: 'Shri Kashi Vishwanath Temple in Varanasi',
  [LOCAL_IMAGES.manikarnikaGhat]: 'Manikarnika Ghat in Varanasi',
  [LOCAL_IMAGES.ayodhyaRamMandir]: 'Shri Ram Mandir in Ayodhya',
  [LOCAL_IMAGES.ujjain]: 'Ujjain pilgrimage destination',
  [LOCAL_IMAGES.vindhyachal]: 'Vindhyachal pilgrimage destination',
  [LOCAL_IMAGES.vrindavan]: 'Vrindavan pilgrimage destination',
};

export function getPackageImageAlt(image, packageName) {
  return imageAltByPath[image] || packageName;
}
