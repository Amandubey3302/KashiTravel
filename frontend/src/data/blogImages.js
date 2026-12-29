// Existing project photographs and individually licensed additions. See docs/seo/image-credits.md.
const ccBySa = 'https://creativecommons.org/licenses/by-sa/4.0/';
export const blogImages = {
  temple: {
    base: 'blog/kashi-vishwanath-dham-entrance', widths: [480, 960], height: 720,
    alt: 'Stone entrance gate of Shri Kashi Vishwanath Dham with pilgrims outside',
    credit: { author: 'Gannu03', source: 'https://commons.wikimedia.org/wiki/File:Shri_Kashi_Vishwanath_Temple_6.jpg', license: ccBySa, label: 'BY-SA' },
  },
  evening: { base: 'assi-ghat-ganga-aarti', widths: [480], height: 373, alt: 'Ganga Aarti officiants holding lamps on the Varanasi riverfront' },
  assi: { base: 'assi-ghat', widths: [480, 800], height: 750, alt: 'Steps and terraces at Assi Ghat on the Ganga in Varanasi' },
  river: { base: 'homebg', widths: [800, 1600], height: 1067, alt: 'Varanasi ghats and boats along the west bank of the Ganga' },
  city: { base: 'varanasi', widths: [480, 800], height: 450, alt: 'The stepped riverfront and historic buildings of Varanasi' },
  ayodhya: { base: 'ayodhya-ram-mandir', widths: [480, 800, 1600], height: 1209, alt: 'Exterior of Shri Ram Mandir in Ayodhya' },
  ghats: {
    base: 'blog/varanasi-ghats-at-dawn', widths: [480, 800, 1280], height: 570,
    alt: 'Boats on the Ganga alongside the Varanasi ghats in the morning',
    credit: { author: 'Goku2356', source: 'https://commons.wikimedia.org/wiki/File:Varanasi_ghats_in_the_morning.jpg', license: ccBySa, label: 'BY-SA' },
  },
  kandwa: {
    base: 'blog/kardameshwar-temple-kandwa', widths: [480, 800], height: 1067,
    alt: 'The stone porch and carved spire of Kardameshwar Mahadev Temple at Kandwa',
    credit: { author: 'Poorvaa27', source: 'https://commons.wikimedia.org/wiki/File:Kardmeshwar_Temple.jpg', license: ccBySa, label: 'BY-SA' },
  },
  festival: {
    base: 'blog/dev-deepawali-ghats-2023', widths: [480, 960], height: 640,
    alt: 'Varanasi riverfront buildings illuminated at night during preparations for Dev Deepawali',
    credit: { author: 'Goutam1962', source: 'https://commons.wikimedia.org/wiki/File:Ghats_of_Varanasi_Getting_ready_for_Dev_Deepawali_41.jpg', license: ccBySa, label: 'BY-SA', caption: 'Festival preparations, November 2023.' },
  },
  goldenSpire: {
    base: 'blog/kashi-vishwanath-golden-spire', widths: [480, 960], height: 1280,
    alt: 'The illuminated golden shikhara of Kashi Vishwanath Temple visible above the precinct wall',
    credit: { author: 'AYUSHR697', source: 'https://commons.wikimedia.org/wiki/File:Kashi_vishwanath_temple_varanasi.jpg', license: 'https://creativecommons.org/licenses/by/4.0/', label: 'BY', caption: 'The golden shikhara in February 2026.' },
  },
  laliFestival: {
    base: 'blog/dev-deepawali-lali-ghat-2023', widths: [480, 960], height: 1707,
    alt: 'Devotees attending a festival ritual beneath strings of lights at Lali Ghat',
    credit: { author: 'Goutam1962', source: 'https://commons.wikimedia.org/wiki/File:Devdepawali_at_Lali_Ghat_Varanasi_24.jpg', license: ccBySa, label: 'BY-SA', caption: 'Dev Deepawali at Lali Ghat, November 2023.' },
  },
};

export function getBlogImage(post) {
  const image = blogImages[post.imageKey] ?? blogImages.river;
  return {
    src: post.image ?? '/images/' + image.base + '-' + image.widths.at(-1) + '.webp',
    srcSet: post.image ? undefined : image.widths.map((width) => '/images/' + image.base + '-' + width + '.webp ' + width + 'w').join(', '),
    alt: post.imageAlt ?? image.alt,
    width: post.imageWidth ?? image.widths.at(-1),
    height: post.imageHeight ?? image.height,
  };
}
