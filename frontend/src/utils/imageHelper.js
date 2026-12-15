// Helper utility for mapping packages and spiritual destinations to local images in /images/

export const FALLBACK_IMAGE = '/images/assi-ghat-ganga-aarti.jpg';

export const LOCAL_IMAGES = {
  heroGangaAarti: '/images/assi-ghat-ganga-aarti.jpg',
  assiGhat: '/images/assi-ghat.jpg',
  varanasi: '/images/varanasi.jpg',
  vishwanathTemple: '/images/vishwanath-temple.jpg',
  manikarnikaGhat: '/images/manikarnikaghat.jpg',
  ayodhyaRamMandir: '/images/ayodhya-ram-mandir-optimized.jpg',
  ujjain: '/images/ujjain.jpg',
  vindhyachal: '/images/vindhyachal.jpg',
  vrindavan: '/images/vrindavan.webp',
  general: '/images/images.jpg'
};

const OPTIMIZED_LOCAL_IMAGE_PATHS = {
  '/images/ayodhya-ram-mandir.jpg': '/images/ayodhya-ram-mandir-optimized.jpg'
};

/**
 * Returns a high-definition local spiritual image path based on package destination/category/title
 * @param {Object} pkg
 * @param {number} index
 * @returns {string}
 */
export const getPackageImage = (pkg, index = 0) => {
  if (!pkg) return FALLBACK_IMAGE;

  // If the package has valid local image paths already configured
  if (pkg.images && Array.isArray(pkg.images) && pkg.images.length > index) {
    const img = pkg.images[index];
    if (img && typeof img === 'string') {
      // If already a local image path
      if (img.startsWith('/images/') || img.startsWith('images/')) {
        const normalizedPath = img.startsWith('/') ? img : `/${img}`;
        return OPTIMIZED_LOCAL_IMAGE_PATHS[normalizedPath] || normalizedPath;
      }
    }
  }

  // Determine appropriate spiritual image based on destinations, category, and name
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

