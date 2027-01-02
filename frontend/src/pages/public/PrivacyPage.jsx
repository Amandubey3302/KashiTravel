import React from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-3xl border-2 border-gold-400 bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 p-6 text-cream-100 shadow-xl sm:p-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold-400">Website policy</p>
          <h1 className="font-playfair text-3xl font-bold text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">How Make You Kashi Trip handles information shared through this website.</p>
        </header>

        <main className="space-y-6">
          <section className="rounded-2xl border border-gold-200 bg-white p-5 sm:p-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-maroon-900">Information We Collect</h2>
            <p className="text-sm leading-7 text-stone-700 sm:text-base">When you submit an enquiry or booking request, we may collect your name, email address, phone number, travel dates, destination preferences and message details. We use this information only to respond to the request and discuss available itinerary arrangements.</p>
          </section>

          <section className="rounded-2xl border border-gold-200 bg-white p-5 sm:p-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-maroon-900">How We Use Information</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-stone-700 sm:text-base">
              <li>To answer questions and provide requested package or travel guidance.</li>
              <li>To confirm itinerary details, travel requirements and availability.</li>
              <li>To maintain the website, prevent misuse and improve user experience.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-gold-200 bg-white p-5 sm:p-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-maroon-900">Sharing and Security</h2>
            <p className="text-sm leading-7 text-stone-700 sm:text-base">We do not sell personal information. Details are shared only when reasonably needed to process your enquiry or with service providers that support the website. Reasonable administrative and technical safeguards are used to protect submitted information.</p>
          </section>

          <section className="rounded-2xl border border-gold-200 bg-white p-5 sm:p-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-maroon-900">Cookies and Analytics</h2>
            <p className="text-sm leading-7 text-stone-700 sm:text-base">The website may use essential browser storage and analytics or measurement tools to understand aggregate traffic and improve pages. You can control optional cookies through your browser settings.</p>
          </section>

          <section className="rounded-2xl border border-gold-200 bg-white p-5 sm:p-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-maroon-900">Contact Us</h2>
            <p className="text-sm leading-7 text-stone-700 sm:text-base">For privacy questions or to request correction or deletion of an enquiry, call <a className="font-semibold text-maroon-800 underline" href="tel:+916391123302">+91 63911 23302</a> or <Link className="font-semibold text-maroon-800 underline" to="/contact">use the contact page</Link>.</p>
          </section>
        </main>
      </div>
    </div>
  );
}
