import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Trash2,
  CheckCircle,
  Phone,
  Mail,
  RefreshCw,
  Search,
  Filter,
  CheckCheck
} from 'lucide-react';
import client from '../../api/client';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (statusFilter !== 'All') {
        params.status = statusFilter;
      }
      const res = await client.get('/inquiries', { params });
      if (res.data && res.data.inquiries) {
        setInquiries(res.data.inquiries);
      }
    } catch (err) {
      console.error('Failed to load inquiries:', err);
      setError('Unable to fetch inquiries from API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await client.put(`/inquiries/${id}`, { status: newStatus });
      setSuccessMsg(`Inquiry status updated to ${newStatus}.`);
      fetchInquiries();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete inquiry from "${name}"?`)) return;

    try {
      await client.delete(`/inquiries/${id}`);
      setSuccessMsg('Inquiry removed successfully.');
      fetchInquiries();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete inquiry.');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
        <div>
          <h1 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
            Pilgrim Inquiries & Leads
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Real inquiries submitted through contact and consultation forms.
          </p>
        </div>

        <button
          onClick={fetchInquiries}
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

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 bg-white p-2 rounded-2xl border border-stone-200 overflow-x-auto">
        {['All', 'New', 'Contacted', 'Resolved', 'Closed'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`text-xs px-4 py-2 rounded-xl font-medium transition-all ${
              statusFilter === st
                ? 'bg-maroon-800 text-gold-200 font-bold shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Inquiries Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        {loading ? (
          <LoadingSpinner text="Fetching Pilgrim Inquiries from Database..." />
        ) : inquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-stone-50 text-stone-600 border-b border-stone-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Devotee Name</th>
                  <th className="py-3 px-4 font-semibold">Contact Info</th>
                  <th className="py-3 px-4 font-semibold">Interest</th>
                  <th className="py-3 px-4 font-semibold">Message Requirement</th>
                  <th className="py-3 px-4 font-semibold">Received</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {inquiries.map((inq) => (
                  <tr key={inq._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-stone-900 whitespace-nowrap">
                      {inq.name}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      <p className="font-semibold text-stone-800 flex items-center space-x-1">
                        <Phone className="w-3 h-3 text-saffron-600 inline" />
                        <span>{inq.phone}</span>
                      </p>
                      {inq.email && (
                        <p className="text-stone-500 flex items-center space-x-1 mt-0.5">
                          <Mail className="w-3 h-3 text-stone-400 inline" />
                          <span>{inq.email}</span>
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-stone-800 font-medium whitespace-nowrap">
                      {inq.packageInterest || 'General Inquiry'}
                    </td>
                    <td className="py-3.5 px-4 text-stone-600 max-w-sm">
                      <p className="line-clamp-2">{inq.message}</p>
                    </td>
                    <td className="py-3.5 px-4 text-stone-500 text-xs whitespace-nowrap">
                      {formatDate(inq.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          inq.status === 'New'
                            ? 'bg-amber-100 text-amber-800'
                            : inq.status === 'Contacted'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-1.5">
                        {inq.status !== 'Contacted' && (
                          <button
                            onClick={() => handleUpdateStatus(inq._id, 'Contacted')}
                            className="p-1.5 text-blue-600 hover:text-blue-800 text-xs font-semibold"
                            title="Mark Contacted"
                          >
                            Mark Contacted
                          </button>
                        )}
                        {inq.status !== 'Resolved' && (
                          <button
                            onClick={() => handleUpdateStatus(inq._id, 'Resolved')}
                            className="p-1.5 text-emerald-600 hover:text-emerald-800 text-xs font-semibold"
                            title="Mark Resolved"
                          >
                            Resolve
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(inq._id, inq.name)}
                          className="p-1.5 text-rose-600 hover:text-rose-800"
                          title="Delete"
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
            <p className="font-playfair text-xl font-bold text-stone-800 mb-1">No Inquiries Found</p>
            <p className="text-xs text-stone-500">
              When pilgrims submit messages via the contact form, they will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

