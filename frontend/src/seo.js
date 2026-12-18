import { blogPosts } from './data/blogPosts.js';

const origin = 'https://makeyoukashitrip.com';
const brand = 'Make You Kashi Trip';
const home = {
  title: 'Kashi Vishwanath Darshan in Varanasi | Make You Kashi Trip',
  description: 'Plan a Kashi pilgrimage with temple visits, Ganga Aarti and local experiences. Explore Varanasi tours and journeys to Ayodhya and Prayagraj.',
  keywords: ['Kashi Vishwanath darshan', 'Varanasi pilgrimage', 'Ganga Aarti in Varanasi', 'Kashi tour'],
  image: '/images/homebg-1600.webp',
  imageAlt: 'The ghats of Varanasi on the Ganges',
};
const packages = {
  title: 'Kashi Trip Package | Varanasi, Ayodhya & Prayagraj',
  description: 'Compare Kashi trip packages for Varanasi, Ayodhya and Prayagraj. Check routes, durations, listed inclusions and prices before sending a booking request.',
  keywords: ['Kashi trip package', 'Kashi yatra package', 'Varanasi tour packages', 'Kashi Ayodhya Prayagraj tour packages'],
  image: '/images/ayodhya-ram-mandir-1600.webp',
  imageAlt: 'Shri Ram Mandir in Ayodhya',
};
const pageSeo = {
  '/experiences': {
    title: 'Varanasi Spiritual Experiences & Ganga Aarti | Make You Kashi Trip',
    description: 'Explore Varanasi experiences including Ganga Aarti, sunrise boat rides, Kashi Vishwanath darshan and Sarnath. Check package itineraries for details.',
    keywords: ['Varanasi spiritual experiences', 'Ganga Aarti in Varanasi', 'Varanasi sunrise boat ride', 'Sarnath visit'],
  },
  '/guide': {
    title: 'Kashi Vishwanath Sugam Darshan Booking Guide | Make You Kashi Trip',
    description: 'Check Kashi Vishwanath Sugam Darshan booking guidance and current entry rules. Package assistance is itinerary-specific; enquiries do not reserve temple entry.',
    keywords: ['Kashi Vishwanath Sugam Darshan booking', 'Kashi Vishwanath darshan guide', 'Sugam Darshan package assistance', 'Varanasi temple visit planning'],
  },
  '/blog': {
    title: 'Kashi Travel Blog & Guides | Make You Kashi Trip',
    description: 'Read practical Varanasi travel guides, Sarnath visit planning and Kashi-Ayodhya-Prayagraj itinerary advice, with links to official sources and current packages.',
    keywords: ['Kashi travel blog', 'Varanasi travel guide', 'Sarnath visit planning', 'Kashi pilgrimage guides'],
    image: '/images/homebg-1600.webp',
    imageAlt: 'The ghats of Varanasi on the Ganges',
    url: origin + '/blog',
    canonical: origin + '/blog',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Kashi Travel Blog & Guides',
      url: origin + '/blog',
      description: 'Practical travel planning guides for Kashi, Varanasi and nearby pilgrimage destinations.',
      blogPost: blogPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: origin + '/blog/' + encodeURIComponent(post.slug),
        datePublished: post.datePublished,
      })),
    },
  },
  '/about': {
    title: 'About Make You Kashi Trip | Kashi Pilgrimage Planning',
    description: 'Learn about Make You Kashi Trip and our approach to Kashi pilgrimage planning, Varanasi temple visits and multi-destination yatra itineraries.',
    keywords: ['Kashi pilgrimage planning', 'Varanasi pilgrimage assistance', 'Kashi travel planning', 'multi-city pilgrimage itineraries'],
  },
  '/contact': {
    title: 'Kashi Yatra Enquiry | Make You Kashi Trip',
    description: 'Contact Make You Kashi Trip about Varanasi tour packages, Kashi darshan and custom yatra planning. Share your dates and travel requirements.',
    keywords: ['Kashi yatra enquiry', 'Varanasi tour enquiry', 'custom Kashi yatra', 'pilgrimage package enquiry'],
  },
};

const packageKeywordTargets = {
  'divine-kashi-darshan-3d2n': {
    primaryKeyword: 'Kashi Vishwanath tour package',
    secondaryKeywords: [
      '3 day Kashi yatra package',
      'Kashi Vishwanath Sugam Darshan assistance',
      'Varanasi Ganga Aarti and Sarnath package',
    ],
    title: 'Kashi Vishwanath Tour Package | 3 Days | Make You Kashi Trip',
    description: '3-day Kashi Vishwanath tour package with Ganga Aarti, Sarnath and listed VIP Sugam Darshan assistance. Package enquiries do not reserve temple entry.',
    heading: 'Kashi Vishwanath Tour Package: Divine Kashi Darshan',
    intro: 'This 3-day Varanasi itinerary includes Kashi Vishwanath darshan, listed assistance with VIP Sugam Darshan, Ganga Aarti and Sarnath. Review the inclusions and confirm darshan arrangements before sending a package booking request.',
    guideLink: true,
  },
  'ayodhya-ram-lalla-darshan-kashi-special-3d2n': {
    primaryKeyword: 'Varanasi to Ayodhya tour package',
    secondaryKeywords: [
      'Ayodhya Varanasi tour package',
      '3 day Varanasi Ayodhya pilgrimage',
      'Ram Mandir and Kashi Vishwanath tour',
    ],
    title: 'Varanasi to Ayodhya Tour Package | 3 Days | Make You Kashi Trip',
    description: '3-day Varanasi to Ayodhya tour package with Kashi Vishwanath, Ram Mandir, private transfers and two hotel nights. Review the itinerary and booking details.',
    heading: 'Varanasi to Ayodhya Tour Package (3 Days / 2 Nights)',
    intro: 'Travel from Varanasi to Ayodhya on this 3-day itinerary, with Kashi Vishwanath, Ram Mandir and local temple visits. Review pickup and drop details, inclusions and route before sending a booking request.',
    faq: 'The current listing is a 3 Days / 2 Nights itinerary; no one-day package is listed in the catalogue. Contact us to ask whether a custom schedule may be available for your travel dates.',
  },
  'kashi-ayodhya-prayagraj-sangam-5d4n': {
    primaryKeyword: 'Ayodhya Varanasi Prayagraj tour',
    secondaryKeywords: [
      'Kashi Ayodhya Prayagraj tour package',
      'Varanasi Ayodhya Prayagraj itinerary',
      '5 day Ayodhya Varanasi Prayagraj pilgrimage',
    ],
    title: 'Ayodhya Varanasi Prayagraj Tour | 5 Days | Make You Kashi Trip',
    description: '5-day Kashi, Ayodhya and Prayagraj pilgrimage. Check the daily itinerary, temple visits and listed transfers before sending a booking request.',
    heading: 'Ayodhya, Varanasi & Prayagraj Tour Package (5 Days / 4 Nights)',
    intro: 'This 5-day pilgrimage brings together Kashi (Varanasi), Ayodhya and Prayagraj. Review the day-by-day route, darshan stops, listed transfers and inclusions before sending a booking request.',
  },
};

export function getPackagePage(searchParams) {
  const value = searchParams.get('page') ?? '';
  const page = /^\d+$/.test(value) ? Number(value) : 1;
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function getPageSeo(pathname, search = '') {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path !== '/' && path !== '/packages') return pageSeo[path] ?? {
    title: 'Make You Kashi Trip | Kashi Pilgrimage Planning',
    description: 'Explore pilgrimage itineraries and travel planning for Kashi, Varanasi and nearby destinations.',
  };

  const isPackages = path === '/packages';
  const params = new URLSearchParams(search);
  const page = isPackages ? getPackagePage(params) : 1;
  const filtered = isPackages && ['search', 'category', 'sort'].some((key) => params.get(key)?.trim());
  const url = origin + path + (page > 1 ? '?page=' + page : '');
  const content = isPackages ? packages : home;
  const title = page > 1 ? content.title.replace(' | ', ' (Page ' + page + ') | ') : content.title;

  return {
    ...content,
    title,
    url,
    canonical: filtered ? undefined : url,
    robots: filtered ? 'noindex, follow' : undefined,
    schema: filtered ? undefined : {
      '@context': 'https://schema.org',
      '@type': isPackages ? 'CollectionPage' : 'WebSite',
      name: isPackages ? title.split(' | ')[0] : brand,
      url,
      description: content.description,
      ...(isPackages && { isPartOf: { '@type': 'WebSite', name: brand, url: origin + '/' } }),
    },
  };
}

export function getPackageDetailSeo(pkg, image, imageAlt) {
  const url = origin + '/packages/' + encodeURIComponent(pkg.slug);
  const destinations = pkg.destinations?.join(', ') || pkg.name;
  const duration = pkg.duration?.trim();
  const detailText = [duration, destinations, 'itinerary, listed inclusions and booking request'].filter(Boolean).join(' ');
  const description = detailText.length <= 160
    ? 'Explore the ' + detailText + '.'
    : 'Explore ' + [duration, destinations, 'itinerary and listed inclusions'].filter(Boolean).join(' ').slice(0, 145).replace(/\s+\S*$/, '') + '.';
  const packageText = [
    pkg.name,
    pkg.slug,
    pkg.overview,
    pkg.tagline,
    ...(pkg.highlights ?? []),
  ].join(' ').toLowerCase();
  const packageTitleText = [pkg.name, pkg.slug].join(' ').toLowerCase();
  const keywordRoute = pkg.destinations?.map((destination) => destination.replace(/\s*\([^)]*\)/g, '').trim()).join('–') || pkg.name;
  const isPindDaan = packageText.includes('pind daan');
  const isRudrabhishek = packageText.includes('rudrabhishek');
  const isPanchkroshi = packageText.includes('panchkroshi');
  const keywordTarget = packageKeywordTargets[pkg.slug];
  const isWeekend = packageTitleText.includes('weekend');
  const isPurvanchalCircuit = packageTitleText.includes('complete-purvanchal');
  const isJyotirlingaCircuit = packageTitleText.includes('jyotirlinga')
    || packageTitleText.includes('mahakaleshwar')
    || packageTitleText.includes('omkareshwar');
  const isShaktipeeth = packageTitleText.includes('shaktipeeth')
    || (packageText.includes('vindhyachal') && packageText.includes('shaktipeeth'));
  const durationText = duration?.match(/(\d+)\s*Days?\s*\/\s*(\d+)\s*Nights?/i);
  const durationKeyword = durationText ? `${durationText[1]} day` : duration?.toLowerCase();
  const durationPrefix = durationKeyword ? durationKeyword + ' ' : '';
  let primaryKeyword;
  if (isPindDaan) primaryKeyword = `${durationPrefix}${keywordRoute} Pind Daan tour package`;
  else if (isRudrabhishek) primaryKeyword = `${durationPrefix}Kashi Vishwanath Rudrabhishek package`;
  else if (isPanchkroshi) primaryKeyword = `${durationPrefix}Kashi Panchkroshi Parikrama package`;
  else if (isWeekend) primaryKeyword = `${durationPrefix}Varanasi Subah-e-Banaras weekend tour`;
  else if (isPurvanchalCircuit) primaryKeyword = `${durationPrefix}Purvanchal pilgrimage package`;
  else if (isShaktipeeth) primaryKeyword = `${durationPrefix}Kashi Vindhyachal Shaktipeeth yatra`;
  else primaryKeyword = `${durationPrefix}${keywordRoute} pilgrimage package`;
  primaryKeyword = keywordTarget?.primaryKeyword ?? primaryKeyword;
  const experienceKeywords = [];
  if (isPindDaan) experienceKeywords.push('Kashi and Gaya Pind Daan');
  if (packageText.includes('bodh gaya')) experienceKeywords.push('Bodh Gaya Buddhist pilgrimage');
  if (packageText.includes('naimisharanya')) experienceKeywords.push('Naimisharanya Ayodhya yatra');
  if (packageText.includes('mathura') && packageText.includes('vrindavan')) experienceKeywords.push('Mathura Vrindavan Kashi tour');
  if (packageText.includes('ujjain') || packageText.includes('omkareshwar')) experienceKeywords.push('Kashi Ujjain Jyotirlinga yatra');
  if (packageText.includes('chitrakoot')) experienceKeywords.push('Chitrakoot Prayagraj pilgrimage');
  if (isRudrabhishek) experienceKeywords.push('Kashi Vishwanath Rudrabhishek');
  if (packageText.includes('ram mandir') || packageText.includes('ram janmabhoomi')) experienceKeywords.push('Ayodhya Ram Mandir darshan');
  if (isShaktipeeth && !packageTitleText.includes('shaktipeeth')) experienceKeywords.push('Vindhyachal temple darshan');
  if (packageText.includes('ganga aarti')) experienceKeywords.push('Varanasi Ganga Aarti');
  if (packageText.includes('sarnath')) experienceKeywords.push('Varanasi Sarnath tour');
  if (isJyotirlingaCircuit) experienceKeywords.push(`${keywordRoute} Jyotirlinga tour`);
  if (packageText.includes('kashi vishwanath')) experienceKeywords.push('Kashi Vishwanath darshan');
  const secondaryKeywords = keywordTarget?.secondaryKeywords ?? [
    `${keywordRoute} itinerary`,
    ...experienceKeywords,
  ].filter((keyword) => keyword !== primaryKeyword).slice(0, 3);
  let previewImage;
  try {
    const parsed = new URL(image, origin);
    if (['http:', 'https:'].includes(parsed.protocol)) previewImage = parsed.href;
  } catch {
    // A malformed catalog image should not prevent metadata from rendering.
  }
  const crumbs = [
    { name: 'Home', item: origin + '/' },
    { name: 'Yatra Packages', item: origin + '/packages' },
    { name: pkg.name, item: url },
  ];

  return {
    title: keywordTarget?.title ?? (pkg.name + (duration ? ' (' + duration + ')' : '') + ' | ' + brand),
    description: keywordTarget?.description ?? description,
    heading: keywordTarget?.heading ?? pkg.name,
    intro: keywordTarget?.intro,
    faq: keywordTarget?.faq,
    guideLink: keywordTarget?.guideLink,
    keywords: [primaryKeyword, ...secondaryKeywords],
    image: previewImage ?? home.image,
    imageAlt: previewImage ? imageAlt : home.imageAlt,
    url,
    canonical: url,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, ...crumb,
      })),
    },
  };
}

export function getBlogPostSeo(post) {
  const url = origin + '/blog/' + encodeURIComponent(post.slug);
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Kashi Travel Blog', item: origin + '/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };
  const article = {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: [new URL(post.image ?? home.image, origin).href],
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    author: { '@type': 'Organization', name: brand, url: origin + '/about' },
    publisher: { '@type': 'Organization', name: brand, url: origin + '/' },
    articleSection: post.category,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return {
    title: post.seoTitle,
    description: post.description,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    image: post.image ?? home.image,
    imageAlt: post.imageAlt ?? home.imageAlt,
    url,
    canonical: url,
    openGraphType: 'article',
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    articleSection: post.category,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [article, breadcrumb],
    },
  };
}

export function getSeoTags(seo, rendered = false) {
  const tags = [
    ['title', {}, seo.title],
    ['meta', { name: 'description', content: seo.description }],
  ];

  if (seo.url) {
    const image = new URL(seo.image, origin).href;
    tags.push(
      ['meta', { property: 'og:type', content: seo.openGraphType ?? 'website' }],
      ['meta', { property: 'og:site_name', content: brand }],
      ['meta', { property: 'og:title', content: seo.title }],
      ['meta', { property: 'og:description', content: seo.description }],
      ['meta', { property: 'og:url', content: seo.url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:alt', content: seo.imageAlt }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    );
    if (seo.openGraphType === 'article') {
      tags.push(
        ['meta', { property: 'article:published_time', content: seo.datePublished }],
        ['meta', { property: 'article:modified_time', content: seo.dateModified }],
        ['meta', { property: 'article:section', content: seo.articleSection }],
      );
    }
  }

  if (rendered && seo.canonical) tags.push(['link', { rel: 'canonical', href: seo.canonical }]);
  if (rendered && seo.robots) tags.push(['meta', { name: 'robots', content: seo.robots }]);
  if (seo.schema) tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(seo.schema).replaceAll('<', '\\u003c')]);

  return tags;
}
