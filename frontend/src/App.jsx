import React, { Suspense, lazy } from 'react';
import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import SmoothScroll from './components/common/SmoothScroll';
import WhatsAppButton from './components/common/WhatsAppButton';
import LoadingSpinner from './components/common/LoadingSpinner';
import PageSeo from './components/common/PageSeo';

// Public Pages
import HomePage from './pages/public/HomePage';
const PackagesPage = lazy(() => import('./pages/public/PackagesPage'));
const PackageDetailPage = lazy(() => import('./pages/public/PackageDetailPage'));
const ExperiencesPage = lazy(() => import('./pages/public/ExperiencesPage'));
// Start the guide chunk download as soon as the app module loads on that route.
// This avoids showing a short fallback page and then pushing the footer down.
const guidePageModule = typeof window !== 'undefined' && window.location.pathname === '/guide'
  ? import('./pages/public/GuidePage')
  : null;
const GuidePage = lazy(() => guidePageModule ?? import('./pages/public/GuidePage'));
const BlogPage = lazy(() => import('./pages/public/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/public/BlogPostPage'));
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));

// Admin Pages
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
import ProtectedRoute from './components/admin/ProtectedRoute';
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminPackagesPage = lazy(() => import('./pages/admin/AdminPackagesPage'));
const AdminBookingsPage = lazy(() => import('./pages/admin/AdminBookingsPage'));
const AdminInquiriesPage = lazy(() => import('./pages/admin/AdminInquiriesPage'));
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminReviewsPage'));
const AdminProfilePage = lazy(() => import('./pages/admin/AdminProfilePage'));

// Public Layout with Navbar & Footer
function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <Suspense fallback={<main className="flex-1"><LoadingSpinner text="Loading page..." /></main>}>
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </Suspense>
    </div>
  );
}

// 404 Page
function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-[#FAF7F2]">
      <div className="w-16 h-16 rounded-full bg-gold-100 text-maroon-900 flex items-center justify-center font-playfair text-3xl font-bold mb-4 border border-gold-300">
        ॐ
      </div>
      <h2 className="font-playfair text-3xl font-bold text-maroon-900 mb-2">404 - Sacred Path Not Found</h2>
      <p className="text-stone-600 max-w-sm mb-6 text-sm">
        The pilgrimage route you seek is not mapped. Return to the eternal light of Kashi.
      </p>
      <a
        href="/"
        className="bg-maroon-800 text-gold-200 px-6 py-2.5 rounded-xl font-semibold text-sm shadow hover:bg-maroon-900 transition-colors"
      >
        Return to Home Sanctum
      </a>
    </div>
  );
}

export default function App({ pageData = {} } = {}) {
  return (
    <SmoothScroll>
      <PageSeo />
      {/* Global WhatsApp button visible across ALL pages (Public & Admin) */}
      <WhatsAppButton />

      <Suspense fallback={<LoadingSpinner text="Loading page..." />}>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage initialPackages={pageData.featuredPackages ?? null} />} />
            <Route
              path="/packages"
              element={(
                <PackagesPage
                  initialPackages={pageData.packages ?? null}
                  initialTotalPages={pageData.totalPages ?? 1}
                />
              )}
            />
            <Route
              path="/packages/:slug"
              element={<PackageDetailPage initialPackage={pageData.package ?? null} />}
            />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="packages" element={<AdminPackagesPage />} />
            <Route path="bookings" element={<AdminBookingsPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="reviews" element={<AdminReviewsPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
          </Route>
        </Routes>
      </Suspense>
    </SmoothScroll>
  );
}
