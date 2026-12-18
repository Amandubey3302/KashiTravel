import React, { Suspense, useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import LoadingSpinner from '../common/LoadingSpinner';
import {
  LayoutDashboard,
  PackageCheck,
  CalendarCheck2,
  MessageSquare,
  Star,
  UserCog,
  LogOut,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Yatra Packages', path: '/admin/packages', icon: PackageCheck },
    { name: 'Bookings Management', path: '/admin/bookings', icon: CalendarCheck2 },
    { name: 'Inquiries & Leads', path: '/admin/inquiries', icon: MessageSquare },
    { name: 'Pilgrim Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Profile Settings', path: '/admin/profile', icon: UserCog },
  ];

  return (
    // h-screen aur overflow-hidden add kiya taaki sirf andar ka content scroll ho
    <div className="h-screen bg-stone-100 flex flex-col md:flex-row overflow-hidden">
      
      {/* Mobile Top Header */}
      <div className="md:hidden bg-maroon-950 text-cream-100 px-4 py-3 flex items-center justify-between border-b border-gold-500/30 sticky top-0 z-40 shrink-0">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gold-500 text-maroon-950 flex items-center justify-center font-bold font-playfair text-sm">
            ॐ
          </div>
          <span className="font-playfair font-bold text-base text-gold-300">
            Kashi Admin Desk
          </span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 text-gold-300 hover:text-white"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        // Yahan se md:static md:inset-auto hataya hai taaki ye desktop pe bhi fixed rahe
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-maroon-950 text-cream-200 border-r border-gold-500/20 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Brand header */}
          <div className="p-6 border-b border-gold-500/20">
            <Link to="/admin/dashboard" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gold-500 text-maroon-950 flex items-center justify-center font-bold font-playfair text-lg shadow">
                ॐ
              </div>
              <div>
                <h2 className="font-playfair font-bold text-lg text-gold-300 leading-tight">
                  Make You Kashi
                </h2>
                <span className="text-[10px] uppercase tracking-wider text-saffron-400 font-semibold block">
                  Admin Command Center
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-maroon-950 font-semibold shadow-md'
                        : 'text-stone-300 hover:bg-maroon-900/60 hover:text-gold-200'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Profile & Actions */}
        <div className="p-4 border-t border-gold-500/20 space-y-3 shrink-0 bg-maroon-950">
          <div className="bg-maroon-900/60 rounded-xl p-3 border border-gold-500/10 flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gold-600/30 text-gold-300 flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-cream-100 truncate">
                {admin?.name || 'Kashi Yatra Admin'}
              </p>
              <p className="text-[11px] text-stone-400 truncate">
                {admin?.email || 'makeyourkashitrip@gmail.com'}
              </p>
            </div>
          </div>

          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center space-x-2 w-full py-2 px-3 rounded-lg bg-maroon-900/40 hover:bg-maroon-900 text-xs font-medium text-gold-300 border border-gold-500/20 transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 w-full py-2 px-3 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-xs font-medium text-red-200 border border-red-500/20 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto md:ml-64">
        <div className="p-4 sm:p-6 lg:p-8 flex-1">
          <Suspense fallback={<LoadingSpinner text="Loading admin page..." />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
