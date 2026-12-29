import React from 'react';
import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import HomePage from './pages/public/HomePage';
import PackagesPage from './pages/public/PackagesPage';
import PackageDetailPage from './pages/public/PackageDetailPage';

export function renderSeoPage(pathname, pageData = {}) {
  let content;

  if (pathname === '/') {
    content = <HomePage initialPackages={pageData.featuredPackages ?? null} />;
  } else if (pathname === '/packages') {
    content = (
      <PackagesPage
        initialPackages={pageData.packages ?? null}
        initialTotalPages={pageData.totalPages ?? 1}
      />
    );
  } else {
    content = (
      <Routes>
        <Route
          path="/packages/:slug"
          element={<PackageDetailPage initialPackage={pageData.package ?? null} />}
        />
      </Routes>
    );
  }

  return renderToString(
    <StaticRouter location={pathname}>
      <div className="flex flex-col min-h-screen relative">
        <Navbar />
        <main className="flex-1">{content}</main>
        <Footer />
        <WhatsAppButton />
      </div>
    </StaticRouter>
  );
}
