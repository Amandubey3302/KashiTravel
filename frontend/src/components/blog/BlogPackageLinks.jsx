import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../../api/client';
import { blogEvent } from '../../lib/blogAnalytics';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const labels = {
  'divine-kashi-darshan-3d2n': 'Divine Kashi Darshan',
  'kashi-ayodhya-prayagraj-sangam-5d4n': 'Kashi, Ayodhya and Prayagraj Sangam',
  'panch-kroshi-parikrama-kashi-sacred-walk-3d2n': 'Panch Kroshi Parikrama',
  'subah-e-banaras-weekend-spiritual-bliss-2d1n': 'Subah-e-Banaras Weekend',
  'kashi-shaktipeeth-vindhyachal-darshan-4d3n': 'Kashi and Vindhyachal Darshan',
  'kashi-gaya-pind-daan-mukti-yatra-4d3n': 'Kashi and Gaya Yatra',
};

export default function BlogPackageLinks({ post }) {
  const [packages, setPackages] = useState({});
  useEffect(() => {
    const abort = new AbortController();
    for (const slug of post.packages) {
      client.get('/packages/' + slug, { signal: abort.signal })
        .then(({ data }) => {
          if (!abort.signal.aborted && data.package?.slug === slug) {
            setPackages((previous) => ({ ...previous, [slug]: data.package }));
          }
        })
        .catch(() => {});
    }
    return () => abort.abort();
  }, [post.packages]);
  if (!post.packages.length) return null;
  return (
    <section className="blog-tool" aria-labelledby="package-options">
      <h2 id="package-options">Related tour packages</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {post.packages.map((slug) => {
          const pkg = packages[slug];
          const price = typeof pkg?.price === 'number' ? pkg.price : pkg?.price?.standard ?? pkg?.price?.budget;
          return <li key={slug}>
            <Link className="block rounded-xl border border-gold-200 bg-white p-4 hover:border-maroon-800" to={'/packages/' + slug}
              onClick={() => blogEvent('blog_package_click', post.slug, { package_slug: slug })}>
              <h3 className="font-playfair text-lg font-bold text-maroon-950">{pkg?.name ?? labels[slug] ?? slug}</h3>
              {pkg?.duration && <p className="mt-1 text-sm">{pkg.duration}</p>}
              <p className="mt-2 text-sm font-semibold text-maroon-800">{Number.isFinite(price) ? currency.format(price) + ' per person · View itinerary' : 'View itinerary and current pricing'}</p>
            </Link>
          </li>;
        })}
      </ul>
    </section>
  );
}
