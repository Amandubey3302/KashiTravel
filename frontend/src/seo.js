import { blogPosts } from './data/blogPosts.js';
import { getBlogImage } from './data/blogImages.js';

const origin = 'https://makeyoukashitrip.com';
const brand = 'Make You Kashi Trip';
const agencySchema = {
  '@type': ['Organization', 'LocalBusiness', 'TravelAgency'],
  '@id': origin + '/#agency',
  name: brand,
  url: origin + '/',
  telephone: '+91-63911-23302',
  email: 'Makeyourkashitrip@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ravidrapuri near Smile Dental',
    addressLocality: 'Varanasi',
    postalCode: '221010',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Varanasi' },
    { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
  ],
};
const home = {
  title: 'Kashi Vishwanath Darshan in Varanasi | Make You Kashi Trip',
  description: 'Plan a Kashi pilgrimage with temple visits, Ganga Aarti and local experiences. Explore Varanasi tours and journeys to Ayodhya and Prayagraj.',
  keywords: ['Kashi Vishwanath darshan', 'Varanasi pilgrimage', 'Ganga Aarti in Varanasi', 'Kashi tour'],
  image: '/images/homebg-1600.webp',
  imageAlt: 'The ghats of Varanasi on the Ganges',
};
const packages = {
  title: 'Varanasi Tour Packages & Kashi Trip Packages',
  description: 'Compare Varanasi tour packages and Kashi trip packages for Varanasi, Ayodhya and Prayagraj. Check routes, durations, inclusions and prices before booking.',
  keywords: ['Kashi trip package', 'Kashi yatra package', 'Varanasi tour packages', 'Kashi Ayodhya Prayagraj tour packages'],
  image: '/images/ayodhya-ram-mandir-1600.webp',
  imageAlt: 'Shri Ram Mandir in Ayodhya',
};
const pageSeo = {
  '/experiences': {
    title: 'Varanasi Spiritual Experiences & Ganga Aarti',
    description: 'Explore Varanasi experiences including Ganga Aarti, sunrise boat rides, Kashi Vishwanath darshan and Sarnath. Check package itineraries for details.',
    keywords: ['Varanasi spiritual experiences', 'Ganga Aarti in Varanasi', 'Varanasi sunrise boat ride', 'Sarnath visit'],
    schemaType: 'WebPage',
  },
  '/guide': {
    title: 'Kashi Vishwanath Sugam Darshan Booking Guide',
    description: 'Check Kashi Vishwanath Sugam Darshan guidance and current entry rules. Package assistance is itinerary-specific; enquiries do not reserve temple entry.',
    keywords: ['Kashi Vishwanath Sugam Darshan booking', 'Kashi Vishwanath darshan guide', 'Sugam Darshan package assistance', 'Varanasi temple visit planning'],
    schemaType: 'WebPage',
  },
  '/blog': {
    title: 'Varanasi Travel Guides & Kashi Blog | Make You Kashi Trip',
    description: 'Plan a Varanasi trip with practical guides to Kashi Vishwanath, Ganga Aarti, family budgets, local transfers, Sarnath and Ayodhya-Prayagraj routes.',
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
    schemaType: 'AboutPage',
  },
  '/contact': {
    title: 'Kashi Yatra Enquiry | Make You Kashi Trip',
    description: 'Contact Make You Kashi Trip about Varanasi tour packages, Kashi darshan and custom yatra planning across our Varanasi service area.',
    keywords: ['Kashi yatra enquiry', 'Varanasi tour enquiry', 'custom Kashi yatra', 'pilgrimage package enquiry'],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Kashi Yatra Enquiry | Make You Kashi Trip',
      url: origin + '/contact',
      description: 'Contact Make You Kashi Trip for Varanasi tour packages and pilgrimage planning.',
      mainEntity: {
        '@type': 'Organization',
        '@id': origin + '/#agency',
        name: brand,
        url: origin + '/',
        telephone: '+916391123302',
        areaServed: [
          { '@type': 'City', name: 'Varanasi' },
          { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
        ],
      },
    },
  },
  '/privacy': {
    title: 'Privacy Policy | Make You Kashi Trip',
    description: 'Read how Make You Kashi Trip collects, uses and protects information submitted through our website and pilgrimage enquiry forms.',
    keywords: ['Make You Kashi Trip privacy policy', 'travel website privacy', 'booking enquiry privacy'],
    schemaType: 'WebPage',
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
    guideLink: true,
  },
  'ayodhya-ram-lalla-darshan-kashi-special-3d2n': {
    primaryKeyword: 'Varanasi to Ayodhya tour package',
    secondaryKeywords: [
      'Ayodhya Varanasi tour package',
      '3 day Varanasi Ayodhya pilgrimage',
      'Ram Mandir and Kashi Vishwanath tour',
    ],
  },
  'kashi-ayodhya-prayagraj-sangam-5d4n': {
    primaryKeyword: 'Ayodhya Varanasi Prayagraj tour',
    secondaryKeywords: [
      'Kashi Ayodhya Prayagraj tour package',
      'Varanasi Ayodhya Prayagraj itinerary',
      '5 day Ayodhya Varanasi Prayagraj pilgrimage',
    ],
  },
};

export function getPackagePage(searchParams) {
  const value = searchParams.get('page') ?? '';
  const page = /^\d+$/.test(value) ? Number(value) : 1;
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function getPageSeo(pathname, search = '') {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path.startsWith('/admin')) {
    return {
      title: 'Admin | ' + brand,
      description: 'Administration area.',
      robots: 'noindex, nofollow',
    };
  }

  if (path !== '/' && path !== '/packages') {
    const content = pageSeo[path];
    if (!content) {
      return {
        title: 'Page Not Found | ' + brand,
        description: 'This page is unavailable. Browse Kashi pilgrimage itineraries and travel guides.',
        robots: 'noindex, follow',
      };
    }

    const { schemaType = 'WebPage', ...page } = content;
    const url = page.url ?? origin + path;
    return {
      ...page,
      image: page.image ?? home.image,
      imageAlt: page.imageAlt ?? home.imageAlt,
      url,
      canonical: page.canonical ?? url,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          agencySchema,
          page.schema ?? {
            '@type': schemaType,
            name: page.title,
            url,
            description: page.description,
            inLanguage: 'en-IN',
            isPartOf: { '@id': origin + '/#website' },
          },
        ],
      },
    };
  }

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
      '@graph': [
        agencySchema,
        {
          '@type': isPackages ? 'CollectionPage' : 'WebSite',
          '@id': url + '#page',
          name: isPackages ? title.split(' | ')[0] : brand,
          url,
          description: content.description,
          inLanguage: 'en-IN',
          ...(isPackages && { isPartOf: { '@type': 'WebSite', '@id': origin + '/#website', name: brand, url: origin + '/' } }),
        },
      ],
    },
  };
}

export function getPackageDetailSeo(pkg, image, imageAlt) {
  const packageName = typeof pkg?.name === 'string' && pkg.name.trim() ? pkg.name.trim() : 'Pilgrimage package';
  const slug = typeof pkg?.slug === 'string' && pkg.slug.trim() ? pkg.slug.trim() : '';
  const url = slug ? origin + '/packages/' + encodeURIComponent(slug) : origin + '/packages';
  const destinations = Array.isArray(pkg?.destinations)
    ? pkg.destinations.filter((destination) => typeof destination === 'string' && destination.trim()).join(', ')
    : '';
  const duration = typeof pkg?.duration === 'string' ? pkg.duration.trim() : '';
  const descriptionText = [
    packageName,
    duration && `(${duration})`,
    destinations && `covering ${destinations}`,
    'Review the itinerary and listed inclusions before sending a booking request.',
  ].filter(Boolean).join(' ');
  const description = descriptionText.length <= 160
    ? descriptionText
    : descriptionText.slice(0, 159).replace(/\s+\S*$/, '').replace(/[.,;:!?]+$/, '') + '.';
  const packageText = [
    packageName,
    slug,
    typeof pkg?.overview === 'string' ? pkg.overview : '',
    typeof pkg?.tagline === 'string' ? pkg.tagline : '',
    ...(Array.isArray(pkg?.highlights) ? pkg.highlights.filter((highlight) => typeof highlight === 'string') : []),
  ].join(' ').toLowerCase();
  const packageTitleText = [packageName, slug].join(' ').toLowerCase();
  const keywordRoute = (destinations
    ? destinations.split(',').map((destination) => destination.replace(/\s*\([^)]*\)/g, '').trim()).join('–')
    : packageName);
  const isPindDaan = packageText.includes('pind daan');
  const isRudrabhishek = packageText.includes('rudrabhishek');
  const isPanchkroshi = packageText.includes('panchkroshi');
  const keywordTarget = packageKeywordTargets[slug];
  const isWeekend = packageTitleText.includes('weekend');
  const isPurvanchalCircuit = packageTitleText.includes('complete-purvanchal');
  const isJyotirlingaCircuit = packageTitleText.includes('jyotirlinga')
    || packageTitleText.includes('mahakaleshwar')
    || packageTitleText.includes('omkareshwar');
  const isShaktipeeth = packageTitleText.includes('shaktipeeth')
    || (packageText.includes('vindhyachal') && packageText.includes('shaktipeeth'));
  const durationText = duration.match(/(\d+)\s*Days?\s*\/\s*(\d+)\s*Nights?/i);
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
  if (typeof image === 'string' && image.trim()) {
    try {
      const parsed = new URL(image, origin);
      if (['http:', 'https:'].includes(parsed.protocol)) previewImage = parsed.href;
    } catch {
      // A malformed catalog image should not prevent metadata from rendering.
    }
  }
  const crumbs = [
    { name: 'Home', item: origin + '/' },
    { name: 'Yatra Packages', item: origin + '/packages' },
    { name: packageName, item: url },
  ];
  const priceValue = typeof pkg?.price === 'number'
    ? pkg.price
    : Number(pkg?.price?.standard ?? pkg?.price?.budget);
  const offer = Number.isFinite(priceValue) && priceValue > 0
    ? {
        '@type': 'Offer',
        url,
        priceCurrency: 'INR',
        price: priceValue,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
      }
    : undefined;
  const productSchema = {
    '@type': 'Product',
    '@id': url + '#package',
    name: packageName,
    description,
    image: previewImage ? [previewImage] : [new URL(home.image, origin).href],
    brand: { '@type': 'Organization', '@id': origin + '/#agency', name: brand },
    category: pkg?.category || 'Spiritual tour package',
    ...(offer && { offers: offer }),
  };

  return {
    title: packageName + (duration ? ' (' + duration + ')' : '') + ' | ' + brand,
    description,
    heading: packageName,
    intro: [
      duration && `This ${duration} itinerary`,
      destinations && `covers ${destinations}`,
      'Review the day-by-day plan and listed inclusions, and confirm arrangements for your dates.',
    ].filter(Boolean).join(' '),
    guideLink: keywordTarget?.guideLink,
    keywords: [primaryKeyword, ...secondaryKeywords],
    image: previewImage ?? home.image,
    imageAlt: previewImage ? imageAlt || packageName : home.imageAlt,
    url,
    canonical: slug ? url : undefined,
    robots: slug ? undefined : 'noindex, follow',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        agencySchema,
        productSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((crumb, index) => ({
            '@type': 'ListItem', position: index + 1, ...crumb,
          })),
        },
      ],
    },
  };
}

export function getBlogPostSeo(post) {
  const url = origin + '/blog/' + encodeURIComponent(post.slug);
  const image = getBlogImage(post);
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
    image: [new URL(image.src, origin).href],
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    author: { '@type': 'Organization', name: post.author, url: origin + '/about' },
    publisher: { '@type': 'Organization', '@id': origin + '/#agency', name: brand, url: origin + '/', telephone: '+916391123302' },
    articleSection: post.category,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
    inLanguage: 'en-IN',
    wordCount: post.wordCount,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return {
    title: post.seoTitle,
    description: post.description,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
    image: image.src,
    imageAlt: image.alt,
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
      ['meta', { property: 'og:locale', content: 'en_IN' }],
      ['meta', { property: 'og:type', content: seo.openGraphType ?? 'website' }],
      ['meta', { property: 'og:site_name', content: brand }],
      ['meta', { property: 'og:title', content: seo.title }],
      ['meta', { property: 'og:description', content: seo.description }],
      ['meta', { property: 'og:url', content: seo.url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:alt', content: seo.imageAlt }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: seo.title }],
      ['meta', { name: 'twitter:description', content: seo.description }],
      ['meta', { name: 'twitter:image', content: image }],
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
