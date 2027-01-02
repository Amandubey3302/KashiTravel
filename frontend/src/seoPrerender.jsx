import React from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import HomePage from './pages/public/HomePage';
import PackagesPage from './pages/public/PackagesPage';
import PackageDetailPage from './pages/public/PackageDetailPage';
import ExperiencesPage from './pages/public/ExperiencesPage';
import GuidePage from './pages/public/GuidePage';
import BlogPage from './pages/public/BlogPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import PrivacyPage from './pages/public/PrivacyPage';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-[#FAF7F2]">
      <div className="w-16 h-16 rounded-full bg-gold-100 text-maroon-900 flex items-center justify-center font-playfair text-3xl font-bold mb-4 border border-gold-300">ॐ</div>
      <h1 className="font-playfair text-3xl font-bold text-maroon-900 mb-2">404 - Sacred Path Not Found</h1>
      <p className="text-stone-600 max-w-sm mb-6 text-sm">The pilgrimage route you seek is not mapped. Return to the eternal light of Kashi.</p>
      <Link to="/" className="bg-maroon-800 text-gold-200 px-6 py-2.5 rounded-xl font-semibold text-sm shadow hover:bg-maroon-900 transition-colors">Return to Home Sanctum</Link>
    </div>
  );
}

export function renderSeoPage(location) {
  return renderToString(
    <StaticRouter location={location}>
      <div className="flex flex-col min-h-screen relative">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/packages/:slug" element={<PackageDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </StaticRouter>
  );
}
