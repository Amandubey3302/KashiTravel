import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import client from '../../api/client';
import usePackageAvailability from '../../api/usePackageAvailability';
import { blogEvent } from '../../lib/blogAnalytics';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export default function BlogPackageLinks({ post }) {
  const [packages, setPackages] = useState([]);
  const clearPackages = useCallback(() => setPackages([]), []);
  usePackageAvailability(packages.length > 0, clearPackages);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPackages() {
      const results = await Promise.allSettled(post.packages.map(async (slug) => {
        const { data } = await client.get('/packages/' + encodeURIComponent(slug), { signal: controller.signal });
        return data?.package?.slug === slug ? data.package : null;
      }));
      if (!controller.signal.aborted) {
        setPackages(results.flatMap((result) => result.status === 'fulfilled' && result.value ? [result.value] : []));
      }
    }

    loadPackages();
    return () => controller.abort();
  }, [post.packages]);

  if (!packages.length) return null;
  return (
    <section className="blog-tool" aria-labelledby="package-options">
      <h2 id="package-options">Related tour packages</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {packages.map((pkg) => {
          const { slug } = pkg;
          const price = typeof pkg.price === 'number' ? pkg.price : pkg.price?.standard ?? pkg.price?.budget;
          return <li key={slug}>
            <Link className="block rounded-xl border border-gold-200 bg-white p-4 hover:border-maroon-800" to={'/packages/' + slug}
              onClick={() => blogEvent('blog_package_click', post.slug, { package_slug: slug })}>
              <h3 className="font-playfair text-lg font-bold text-maroon-950">{pkg.name}</h3>
              {pkg.duration && <p className="mt-1 text-sm">{pkg.duration}</p>}
              <p className="mt-2 text-sm font-semibold text-maroon-800">{Number.isFinite(price) ? currency.format(price) + ' per person · View itinerary' : 'View itinerary and current pricing'}</p>
            </Link>
          </li>;
        })}
      </ul>
    </section>
  );
}
