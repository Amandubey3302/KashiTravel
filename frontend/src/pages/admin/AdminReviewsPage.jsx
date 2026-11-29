import React, { useState, useEffect } from 'react';
import {
  Star,
  Trash2,
  CheckCircle,
  XCircle,
  RefreshCw,
  Search,
  MessageSquare,
  Sparkles,
  MapPin
} from 'lucide-react';
import client from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await client.get('/reviews/admin');
      if (res.data && res.data.reviews) {
        setReviews(res.data.reviews);
      } else {
        setReviews([]);
      }
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
      setError('Unable to load reviews from API.');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleToggleApproval = async (id, currentStatus) => {
    try {
      await client.put(`/reviews/${id}`, { approved: !currentStatus });
      setSuccessMsg(`Review ${!currentStatus ? 'approved' : 'hidden'} successfully.`);
      fetchReviews();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update review status.');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete the review by "${name}"?`)) {
      return;
    }

    try {
      await client.delete(`/reviews/${id}`);
      setSuccessMsg('Review permanently deleted.');
      fetchReviews();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete review.');
    }
  };

  const filteredReviews = reviews.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.comment.toLowerCase().includes(search.toLowerCase()) ||
      r.packageVisited?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
        <div>
          <h1 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
            Pilgrim Reviews & Testimonials
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Real feedback and blessings submitted by yatris across the country.
          </p>
        </div>

        <button
          onClick={fetchReviews}
          className="inline-flex items-center space-x-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors border border-stone-300 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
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

      {/* Search Input */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs flex items-center space-x-3">
        <Search className="w-4 h-4 text-stone-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter reviews by devotee name, yatra package, or keyword..."
          className="w-full text-xs sm:text-sm focus:outline-none bg-transparent placeholder-stone-400"
        />
      </div>

      {/* Reviews Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        {loading ? (
          <LoadingSpinner text="Loading Pilgrim Reviews from Database..." />
        ) : filteredReviews.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-stone-50 text-stone-600 border-b border-stone-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Devotee</th>
                  <th className="py-3 px-4 font-semibold">Rating</th>
                  <th className="py-3 px-4 font-semibold">Package Visited</th>
                  <th className="py-3 px-4 font-semibold">Testimonial Comment</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredReviews.map((r) => (
                  <tr key={r._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <p className="font-semibold text-stone-900">{r.name}</p>
                      <p className="text-xs text-stone-500 flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-saffron-600 inline" />
                        <span>{r.location || 'India'}</span>
                      </p>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center text-amber-500">
                        {[...Array(r.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-stone-800 font-medium whitespace-nowrap">
                      {r.packageVisited || 'Kashi Darshan'}
                    </td>
                    <td className="py-3.5 px-4 text-stone-600 max-w-sm">
                      <p className="font-semibold text-maroon-900 line-clamp-1">{r.title}</p>
                      <p className="line-clamp-2 text-xs mt-0.5">{r.comment}</p>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          r.approved
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {r.approved ? 'Live (Visible)' : 'Hidden'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleToggleApproval(r._id, r.approved)}
                          className={`text-xs px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                            r.approved
                              ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                              : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          }`}
                        >
                          {r.approved ? 'Hide' : 'Approve'}
                        </button>
                        <button
                          onClick={() => handleDelete(r._id, r.name)}
                          className="p-1.5 text-rose-600 hover:text-rose-800 transition-colors"
                          title="Delete Review"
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
            <MessageSquare className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <p className="font-playfair text-xl font-bold text-stone-800 mb-1">No Reviews Found</p>
            <p className="text-xs text-stone-500">
              When yatris leave feedback or you seed reviews, they will display here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

