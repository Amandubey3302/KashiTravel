import React, { useState, useEffect } from 'react';
import {
  CalendarCheck2,
  Trash2,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  RefreshCw,
  Phone,
  Mail,
  Calendar,
  Users,
  Eye,
  AlertCircle
} from 'lucide-react';
import client from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (statusFilter !== 'All') {
        params.status = statusFilter;
      }
      if (searchTerm.trim()) {
        params.search = searchTerm.trim();
      }

      const res = await client.get('/bookings', { params });
      if (res.data && res.data.bookings) {
        setBookings(res.data.bookings);
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
      setError('Unable to load bookings from API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await client.put(`/bookings/${id}`, { status: newStatus });
      setSuccessMsg(`Booking status updated to ${newStatus}.`);
      fetchBookings();
      if (selectedBooking && selectedBooking._id === id) {
        setSelectedBooking({ ...selectedBooking, status: newStatus });
      }
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update booking status.');
    }
  };

  const handleDeleteBooking = async (id, customerName) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) {
      return;
    }

    try {
      await client.delete(`/bookings/${id}`);
      // Instant UI update
      setBookings((prev) => prev.filter((b) => b._id !== id));
      setSuccessMsg(`Booking for ${customerName || 'customer'} deleted successfully.`);
      if (selectedBooking && selectedBooking._id === id) {
        setSelectedBooking(null);
      }
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete booking.');
      fetchBookings();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
        <div>
          <h1 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
            Yatra Bookings Management
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Review incoming pilgrim requests, update approval status, or inspect special puja requirements.
          </p>
        </div>

        <button
          onClick={fetchBookings}
          className="inline-flex items-center space-x-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors border border-stone-300 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Records</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-sm flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchBookings();
          }}
          className="relative w-full md:w-96"
        >
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer, phone, email, or Booking ID..."
            className="w-full pl-10 pr-20 py-2 text-xs sm:text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500"
          />
          <button
            type="submit"
            className="absolute right-1 top-1 bottom-1 bg-maroon-800 text-gold-200 text-xs px-3 rounded-lg font-semibold"
          >
            Find
          </button>
        </form>

        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`text-xs px-3.5 py-1.5 rounded-xl font-medium transition-all ${
                statusFilter === st
                  ? 'bg-maroon-800 text-gold-200 font-bold shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        {loading ? (
          <LoadingSpinner text="Fetching Bookings from Database..." />
        ) : bookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-stone-50 text-stone-600 border-b border-stone-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Booking ID</th>
                  <th className="py-3 px-4 font-semibold">Customer Name</th>
                  <th className="py-3 px-4 font-semibold">Contact Info</th>
                  <th className="py-3 px-4 font-semibold">Yatra Package</th>
                  <th className="py-3 px-4 font-semibold">Travel Dates</th>
                  <th className="py-3 px-4 font-semibold">Pilgrims</th>
                  <th className="py-3 px-4 font-semibold">Total Price</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-maroon-900 whitespace-nowrap">
                      {b.bookingId}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-stone-900 whitespace-nowrap">
                      {b.name}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      <p className="text-stone-800 font-medium">{b.phone}</p>
                      <p className="text-stone-500">{b.email}</p>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-stone-800 max-w-xs truncate">
                      {b.packageName}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-stone-600 whitespace-nowrap">
                      {formatDate(b.travelDateFrom)} - {formatDate(b.travelDateTo)}
                    </td>
                    <td className="py-3.5 px-4 text-stone-700 whitespace-nowrap">
                      {b.guests} {b.guests === 1 ? 'Guest' : 'Guests'}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-maroon-900 whitespace-nowrap">
                      ₹{b.totalPrice?.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          b.status === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : b.status === 'Completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => setSelectedBooking(b)}
                          className="p-1.5 text-stone-600 hover:text-maroon-800"
                          title="View Full Booking Card"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {b.status !== 'Confirmed' && (
                          <button
                            onClick={() => handleStatusUpdate(b._id, 'Confirmed')}
                            className="p-1.5 text-emerald-600 hover:text-emerald-800"
                            title="Confirm Booking"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}

                        {b.status !== 'Cancelled' && (
                          <button
                            onClick={() => handleStatusUpdate(b._id, 'Cancelled')}
                            className="p-1.5 text-amber-600 hover:text-amber-800"
                            title="Cancel Booking"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          onClick={() => handleDeleteBooking(b._id, b.name)}
                          className="p-1.5 text-rose-600 hover:text-rose-800"
                          title="Delete Booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-14 text-center text-stone-500 text-sm">
            <CalendarCheck2 className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <p className="font-playfair text-xl font-bold text-stone-800 mb-1">No Bookings Found</p>
            <p className="text-xs text-stone-500">
              {statusFilter !== 'All' ? `No bookings with status "${statusFilter}".` : 'No bookings recorded in the system yet.'}
            </p>
          </div>
        )}
      </div>

      {/* Booking Details Drawer / Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-2 border-gold-400 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <div>
                <span className="text-[11px] font-mono font-bold text-maroon-800 bg-gold-100 px-2 py-0.5 rounded">
                  {selectedBooking.bookingId}
                </span>
                <h3 className="font-playfair font-bold text-xl text-maroon-900 mt-1">
                  Yatra Booking Dossier
                </h3>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-stone-400 hover:text-stone-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-stone-50 p-3 rounded-xl border space-y-1">
                <p><strong>Package:</strong> {selectedBooking.packageName}</p>
                <p><strong>Rate:</strong> ₹{selectedBooking.pricePerPerson?.toLocaleString('en-IN')} / person</p>
                <p><strong>Pilgrim Count:</strong> {selectedBooking.guests} ({selectedBooking.guestType})</p>
                <p><strong>Total Amount:</strong> <span className="font-bold text-maroon-900 text-base">₹{selectedBooking.totalPrice?.toLocaleString('en-IN')}</span></p>
              </div>

              <div className="space-y-1">
                <p><strong>Devotee:</strong> {selectedBooking.name}</p>
                <p><strong>Phone:</strong> {selectedBooking.phone}</p>
                <p><strong>Email:</strong> {selectedBooking.email}</p>
                <p><strong>Travel Dates:</strong> {formatDate(selectedBooking.travelDateFrom)} to {formatDate(selectedBooking.travelDateTo)}</p>
                <p><strong>Current Status:</strong> <span className="font-bold">{selectedBooking.status}</span></p>
              </div>

              {selectedBooking.specialRequests && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <span className="font-bold text-amber-900 block mb-1">Special Pilgrim Request:</span>
                  <p className="text-stone-700 italic">{selectedBooking.specialRequests}</p>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="pt-3 border-t flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleStatusUpdate(selectedBooking._id, 'Confirmed')}
                  className="bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-800"
                >
                  Confirm
                </button>
                <button
                  onClick={() => handleStatusUpdate(selectedBooking._id, 'Completed')}
                  className="bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-blue-800"
                >
                  Complete
                </button>
                <button
                  onClick={() => handleStatusUpdate(selectedBooking._id, 'Cancelled')}
                  className="bg-stone-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-stone-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteBooking(selectedBooking._id, selectedBooking.name)}
                  className="bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-800"
                >
                  Delete
                </button>
              </div>

              <button
                onClick={() => setSelectedBooking(null)}
                className="text-stone-500 hover:text-stone-800 text-xs font-semibold px-3 py-1.5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

