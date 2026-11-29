import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Package,
  MessageSquare,
  Clock,
  CheckCircle,
  IndianRupee,
  ArrowRight,
  Sparkles,
  RefreshCw,
  PlusCircle,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import client from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await client.get('/admin/stats');
      if (res.data && res.data.success) {
        setStats(res.data.stats);
        setRecentBookings(res.data.recentBookings || []);
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
      setError('Unable to load dashboard stats from the server.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBooking = async (id, name) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) {
      return;
    }
    try {
      await client.delete(`/bookings/${id}`);
      setRecentBookings((prev) => prev.filter((b) => b._id !== id));
      fetchStats();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete booking.');
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Compiling Yatra Metrics & Live Database Statistics..." />;
  }

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats?.totalBookings || 0,
      icon: CalendarCheck,
      color: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    {
      title: 'Pending Requests',
      value: stats?.pendingBookings || 0,
      icon: Clock,
      color: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      title: 'Confirmed Yatras',
      value: stats?.confirmedBookings || 0,
      icon: CheckCircle,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      title: 'Active Packages',
      value: stats?.totalPackages || 0,
      icon: Package,
      color: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    {
      title: 'Pilgrim Inquiries',
      value: stats?.totalInquiries || 0,
      icon: MessageSquare,
      color: 'bg-orange-50 text-orange-700 border-orange-200'
    },
    {
      title: 'Total Revenue',
      value: new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(stats?.totalRevenue || 0),
      icon: IndianRupee,
      color: 'bg-emerald-50 text-emerald-800 border-emerald-300'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-gold-700 uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Real-time Operational Command</span>
          </div>
          <h1 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
            Admin Yatra Dashboard
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Monitor real-time bookings, guest inquiries, and active packages.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={fetchStats}
            className="inline-flex items-center space-x-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors border border-stone-300"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <Link
            to="/admin/packages"
            className="inline-flex items-center space-x-2 bg-maroon-800 hover:bg-maroon-900 text-gold-200 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-colors border border-gold-500/30"
          >
            <PlusCircle className="w-3.5 h-3.5 text-gold-400" />
            <span>Add New Package</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-2xl border bg-white shadow-xs flex items-center justify-between ${card.color}`}
            >
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                  {card.title}
                </p>
                <p className="font-playfair font-bold text-2xl sm:text-3xl text-stone-900 mt-1">
                  {card.value}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white/80 shadow-xs border border-current">
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Bookings Section */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <div>
            <h3 className="font-playfair font-bold text-xl text-maroon-900">
              Recent Yatra Bookings
            </h3>
            <p className="text-xs text-stone-500">Real customer submissions through public website.</p>
          </div>
          <Link
            to="/admin/bookings"
            className="inline-flex items-center space-x-1 text-xs font-semibold text-maroon-800 hover:underline"
          >
            <span>View All Bookings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentBookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-stone-50 text-stone-600 border-b border-stone-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Booking ID</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Package</th>
                  <th className="py-3 px-4 font-semibold">Guests</th>
                  <th className="py-3 px-4 font-semibold">Total Price</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-maroon-900">
                      {b.bookingId}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-stone-900">{b.name}</p>
                      <p className="text-xs text-stone-500">{b.phone}</p>
                    </td>
                    <td className="py-3 px-4 text-stone-800 font-medium">
                      {b.packageName}
                    </td>
                    <td className="py-3 px-4 text-stone-600">
                      {b.guests} {b.guests === 1 ? 'Guest' : 'Guests'}
                    </td>
                    <td className="py-3 px-4 font-bold text-maroon-900">
                      ₹{b.totalPrice?.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          b.status === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDeleteBooking(b._id, b.name)}
                        className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete Booking"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-stone-500 text-sm">
            <p className="font-playfair text-lg text-stone-800 font-bold mb-1">No Bookings Yet</p>
            <p className="text-xs text-stone-500">
              When devotees book from the public site, real-time records will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

