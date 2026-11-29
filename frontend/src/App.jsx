import React from 'react';
import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import SmoothScroll from './components/common/SmoothScroll';
import WhatsAppButton from './components/common/WhatsAppButton';

// Public Pages
import HomePage from './pages/public/HomePage';
import PackagesPage from './pages/public/PackagesPage';
import PackageDetailPage from './pages/public/PackageDetailPage';
import ExperiencesPage from './pages/public/ExperiencesPage';
import GuidePage from './pages/public/GuidePage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminPackagesPage from './pages/admin/AdminPackagesPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminInquiriesPage from './pages/admin/AdminInquiriesPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';

// Public Layout with Navbar & Footer
function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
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

export default function App() {
  return (
    <SmoothScroll>
      {/* Global WhatsApp button visible across ALL pages (Public & Admin) */}
      <WhatsAppButton />

      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/packages/:slug" element={<PackageDetailPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/guide" element={<GuidePage />} />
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
    </SmoothScroll>
  );
}
