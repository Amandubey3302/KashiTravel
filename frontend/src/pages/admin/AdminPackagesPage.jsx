import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Sparkles,
  CheckCircle,
  X,
  Search,
  RefreshCw,
  PlusCircle,
  Eye
} from 'lucide-react';
import client from '../../api/client';
import usePackageAvailability from '../../api/usePackageAvailability';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getPackageImage, FALLBACK_IMAGE } from '../../utils/imageHelper';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const initialFormState = {
    name: '',
    tagline: '',
    duration: '3 Days / 2 Nights',
    destinations: 'Varanasi (Kashi), Sarnath',
    category: 'Kashi Special',
    type: 'Spiritual Yatra',
    featured: false,
    price: 8499,
    overview: '',
    highlights: 'Sunrise boat ride at Assi Ghat\nVIP Darshan at Kashi Vishwanath\nGuided Sarnath excursion',
    included: 'AC Accommodation\nDaily Satvik breakfast and dinner\nPrivate AC vehicle for all transfers\nRiver boat cruise with guide',
    excluded: 'Air/Train tickets\nPersonal pooja samagri dakshina\nPersonal expenses',
    images: ['/images/assi-ghat-ganga-aarti.jpg', '/images/vishwanath-temple.jpg'], // Changed to Array
    itinerary: [
      { day: 1, title: 'Arrival & Evening Ganga Aarti', description: 'Pickup from Varanasi airport, hotel check-in, sunset boat ride for Dashashwamedh Maha Aarti.', activities: 'Station pickup, Sunset boat ride, Ganga Aarti' },
      { day: 2, title: 'Subah-e-Banaras & Vishwanath Corridor', description: 'Dawn boat ride on Ganga, Sugam Darshan at Kashi Vishwanath and Kaal Bhairav.', activities: 'Subah-e-Banaras, Kashi Vishwanath Darshan, Kaal Bhairav' },
      { day: 3, title: 'Sarnath Excursion & Departure', description: 'Morning Sarnath Buddhist park visit, local weaver market, and transfer to airport.', activities: 'Sarnath stupa, Silk shopping, Airport drop' }
    ]
  };

  const [formData, setFormData] = useState(initialFormState);
  const [submitting, setSubmitting] = useState(false);

  const showPackageError = useCallback(() => {
    setPackages([]);
    setError('Failed to fetch packages from API.');
  }, []);
  usePackageAvailability(!loading && packages.length > 0, showPackageError);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPackages() {
      try {
        setLoading(true);
        setError('');
        const records = new Map();
        let lastPage = 1;
        for (let page = 1; page <= lastPage; page += 1) {
          const { data } = await client.get('/packages', {
            params: { page, limit: 100 },
            signal: controller.signal,
          });
          if (controller.signal.aborted) return;
          if (!Array.isArray(data?.packages) || !Number.isSafeInteger(data.totalPages)) {
            throw new Error('Invalid package response');
          }
          for (const pkg of data.packages) records.set(pkg._id, pkg);
          lastPage = data.totalPages;
        }
        setPackages([...records.values()]);
      } catch {
        if (controller.signal.aborted) return;
        showPackageError();
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchPackages();
    return () => controller.abort();
  }, [refreshCount, showPackageError]);

  const refreshPackages = () => setRefreshCount((count) => count + 1);

  const openAddModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData(initialFormState);
    setModalOpen(true);
  };

  const openEditModal = (pkg) => {
    setIsEditing(true);
    setEditingId(pkg._id);
    setFormData({
      name: pkg.name || '',
      tagline: pkg.tagline || '',
      duration: pkg.duration || '',
      destinations: pkg.destinations ? pkg.destinations.join(', ') : '',
      category: pkg.category || 'Kashi Special',
      type: pkg.type || 'Spiritual Yatra',
      featured: pkg.featured || false,
      price: typeof pkg.price === 'number' ? pkg.price : (pkg.price?.standard || pkg.price?.budget || 8499),
      overview: pkg.overview || '',
      highlights: pkg.highlights ? pkg.highlights.join('\n') : '',
      included: pkg.included ? pkg.included.join('\n') : '',
      excluded: pkg.excluded ? pkg.excluded.join('\n') : '',
      images: pkg.images || [], // Keep as array
      itinerary: pkg.itinerary && pkg.itinerary.length > 0 ? pkg.itinerary.map(item => ({
        day: item.day,
        title: item.title,
        description: item.description,
        activities: Array.isArray(item.activities) ? item.activities.join(', ') : (item.activities || '')
      })) : initialFormState.itinerary
    });
    setModalOpen(true);
  };

  // --- GALLERY IMAGE UPLOAD LOGIC ---
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          images: [...(prev.images || []), reader.result] // Save Base64 string to array
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== indexToRemove)
    }));
  };
  // -----------------------------------

  const handleAddItineraryDay = () => {
    const nextDay = formData.itinerary.length + 1;
    setFormData({
      ...formData,
      itinerary: [
        ...formData.itinerary,
        { day: nextDay, title: `Day ${nextDay} Temple Darshans`, description: 'Full day spiritual experiences and local sightseeing.', activities: 'Morning Puja, Temple visit' }
      ]
    });
  };

  const handleRemoveItineraryDay = (indexToRemove) => {
    const updated = formData.itinerary.filter((_, idx) => idx !== indexToRemove).map((item, idx) => ({
      ...item,
      day: idx + 1
    }));
    setFormData({ ...formData, itinerary: updated });
  };

  const handleItineraryChange = (index, field, value) => {
    const updated = [...formData.itinerary];
    updated[index][field] = value;
    setFormData({ ...formData, itinerary: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const payload = {
        name: formData.name.trim(),
        tagline: formData.tagline.trim(),
        duration: formData.duration.trim(),
        destinations: formData.destinations.split(',').map((d) => d.trim()).filter(Boolean),
        category: formData.category,
        type: formData.type,
        featured: Boolean(formData.featured),
        price: Number(formData.price) || 8499,
        overview: formData.overview.trim(),
        highlights: formData.highlights.split('\n').map((h) => h.trim()).filter(Boolean),
        included: formData.included.split('\n').map((i) => i.trim()).filter(Boolean),
        excluded: formData.excluded.split('\n').map((e) => e.trim()).filter(Boolean),
        images: Array.isArray(formData.images) ? formData.images : [], // Pass Array directly
        itinerary: formData.itinerary.map((item, idx) => ({
          day: idx + 1,
          title: item.title,
          description: item.description,
          activities: typeof item.activities === 'string'
            ? item.activities.split(',').map((a) => a.trim()).filter(Boolean)
            : item.activities
        }))
      };

      if (isEditing && editingId) {
        await client.put(`/packages/${editingId}`, payload);
        setSuccessMsg('Package successfully updated! Changes are live on public site.');
      } else {
        await client.post('/packages', payload);
        setSuccessMsg('New Yatra Package successfully created and published!');
      }

      setModalOpen(false);
      refreshPackages();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      console.error('Save package error:', err);
      setError(err.response?.data?.message || 'Failed to save package. Please check required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete package "${name}"?`)) {
      return;
    }

    try {
      await client.delete(`/packages/${id}`);
      setSuccessMsg(`Package "${name}" deleted successfully.`);
      refreshPackages();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete package.');
    }
  };

  const filteredPackages = packages.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase()) ||
      p.duration?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-xs">
        <div>
          <h1 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
            Yatra Packages Catalog
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            Create, update, or remove live packages. Edits reflect instantaneously on the public site.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={refreshPackages}
            className="p-2.5 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-50 transition-colors"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={openAddModal}
            className="inline-flex items-center space-x-2 bg-maroon-800 hover:bg-maroon-900 text-gold-200 px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all border border-gold-500/30"
          >
            <Plus className="w-4 h-4 text-gold-400" />
            <span>Add New Package</span>
          </button>
        </div>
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
          placeholder="Filter packages by title, category, or duration..."
          className="w-full text-xs sm:text-sm focus:outline-none bg-transparent placeholder-stone-400"
        />
      </div>

      {/* Packages Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        {loading ? (
          <LoadingSpinner text="Loading Packages from Database..." />
        ) : filteredPackages.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-stone-50 text-stone-600 border-b border-stone-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Package Name</th>
                  <th className="py-3 px-4 font-semibold">Duration</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Price (₹ / Person)</th>
                  <th className="py-3 px-4 font-semibold">Featured</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredPackages.map((pkg) => (
                  <tr key={pkg._id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={getPackageImage(pkg, 0)}
                          alt={pkg.name || 'Package Thumbnail'}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          className="w-12 h-10 object-cover rounded-lg border border-stone-200 shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-stone-900 line-clamp-1">{pkg.name}</p>
                          <p className="text-[11px] text-stone-500 font-mono">slug: /{pkg.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-stone-700 whitespace-nowrap">
                      {pkg.duration}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="bg-stone-100 text-stone-800 text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-stone-200">
                        {pkg.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                      <span className="text-emerald-700 font-bold text-sm">
                        ₹{typeof pkg.price === 'number' ? pkg.price.toLocaleString('en-IN') : (pkg.price?.standard || pkg.price?.budget || pkg.price || 0)}
                      </span>
                      <span className="text-[10px] text-stone-500 block">/ person</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {pkg.featured ? (
                        <span className="bg-gold-100 text-gold-900 border border-gold-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                          Featured
                        </span>
                      ) : (
                        <span className="text-stone-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-2">
                        <a
                          href={`/packages/${pkg.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-stone-500 hover:text-maroon-800 transition-colors"
                          title="View Live Page"
                        >
                          <Eye className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => openEditModal(pkg)}
                          className="p-1.5 text-blue-600 hover:text-blue-800 transition-colors"
                          title="Edit Package"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(pkg._id, pkg.name)}
                          className="p-1.5 text-red-600 hover:text-red-800 transition-colors"
                          title="Delete Package"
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
          <div className="py-12 text-center text-stone-500 text-sm">
            <p className="font-playfair text-xl font-bold text-stone-800 mb-1">No Packages Found</p>
            <p className="text-xs text-stone-500 mb-4">Click "Add New Package" or run seed script.</p>
            <button
              onClick={openAddModal}
              className="bg-maroon-800 text-gold-200 px-4 py-2 rounded-xl text-xs font-semibold"
            >
              Add First Package
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Package Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full my-8 overflow-hidden shadow-2xl border-2 border-gold-400 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-maroon-900 to-maroon-800 text-cream-100 p-5 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-gold-400" />
                <h3 className="font-playfair font-bold text-xl text-gold-100">
                  {isEditing ? 'Edit Yatra Package' : 'Create New Sacred Yatra Package'}
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Form */}
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
              {/* Basic Details */}
              <div className="space-y-4">
                <h4 className="font-bold text-maroon-900 text-sm uppercase tracking-wider border-b pb-1">
                  1. General Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Package Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Divine Kashi & Ayodhya Yatra"
                      className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Duration *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="e.g. 3 Days / 2 Nights"
                      className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500 bg-white"
                    >
                      <option value="Kashi Special">Kashi Special</option>
                      <option value="Ramayana Circuit">Ramayana Circuit</option>
                      <option value="Shaktipeeth Yatra">Shaktipeeth Yatra</option>
                      <option value="Jyotirlinga Darshan">Jyotirlinga Darshan</option>
                      <option value="Heritage & Culture">Heritage & Culture</option>
                      <option value="Weekend Spiritual">Weekend Spiritual</option>
                      <option value="Rituals & Pind Daan">Rituals & Pind Daan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Yatra Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500 bg-white"
                    >
                      <option value="Spiritual Yatra">Spiritual Yatra</option>
                      <option value="Heritage Tour">Heritage Tour</option>
                      <option value="Pilgrimage Circuit">Pilgrimage Circuit</option>
                      <option value="VIP Darshan">VIP Darshan</option>
                      <option value="Family Special">Family Special</option>
                    </select>
                  </div>

                  <div className="flex items-center pt-5">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        className="w-4 h-4 text-maroon-700 rounded border-stone-300 focus:ring-gold-500"
                      />
                      <span className="text-xs font-bold text-stone-800">Show as Featured on Home</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Destinations Covered (comma-separated) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.destinations}
                    onChange={(e) => setFormData({ ...formData, destinations: e.target.value })}
                    placeholder="Varanasi (Kashi), Sarnath, Ayodhya"
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={formData.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    placeholder="Short poetic description..."
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Overview Narrative
                  </label>
                  <textarea
                    rows={2}
                    value={formData.overview}
                    onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                    placeholder="Detailed introduction to this yatra..."
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              {/* Pricing */}
              <div className="space-y-4">
                <h4 className="font-bold text-maroon-900 text-sm uppercase tracking-wider border-b pb-1">
                  2. Pricing (INR per person)
                </h4>
                <div className="max-w-xs">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Price (₹) per person *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    onWheel={(e) => e.target.blur()}
                    placeholder="e.g. 8499"
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500 font-mono text-sm"
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    Fixed price per pilgrim (₹).
                  </p>
                </div>
              </div>

              {/* Media URLs (Now with Gallery Upload) */}
              <div className="space-y-3">
                <h4 className="font-bold text-maroon-900 text-sm uppercase tracking-wider border-b pb-1">
                  3. Package Images
                </h4>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Upload Images from Gallery
                </label>
                
                <div className="flex items-center space-x-3">
                  <label className="cursor-pointer bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 px-4 py-2 rounded-xl text-xs font-semibold transition-colors">
                    <span>Select Images from Device</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[11px] text-stone-500">You can upload multiple images.</span>
                </div>

                {/* Image Previews */}
                {formData.images && formData.images.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-3">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={img}
                          alt={`Preview ${idx}`}
                          className="w-20 h-20 object-cover rounded-xl border border-stone-200 shadow-sm"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                          title="Remove Image"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Day-Wise Itinerary Builder */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-1">
                  <h4 className="font-bold text-maroon-900 text-sm uppercase tracking-wider">
                    4. Day-Wise Itinerary Plan
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddItineraryDay}
                    className="inline-flex items-center space-x-1 text-xs text-maroon-800 font-semibold hover:underline"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Day</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.itinerary.map((dayItem, idx) => (
                    <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-maroon-900">
                          Day {idx + 1}
                        </span>
                        {formData.itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItineraryDay(idx)}
                            className="text-xs text-red-600 hover:underline"
                          >
                            Remove Day
                          </button>
                        )}
                      </div>

                      <input
                        type="text"
                        placeholder="Day Title (e.g. Arrival in Kashi & Evening Aarti)"
                        value={dayItem.title}
                        onChange={(e) => handleItineraryChange(idx, 'title', e.target.value)}
                        className="w-full px-2.5 py-1.5 border rounded-lg text-xs"
                      />

                      <textarea
                        rows={2}
                        placeholder="Day Description narrative..."
                        value={dayItem.description}
                        onChange={(e) => handleItineraryChange(idx, 'description', e.target.value)}
                        className="w-full px-2.5 py-1.5 border rounded-lg text-xs"
                      />

                      <input
                        type="text"
                        placeholder="Key activities (comma-separated)..."
                        value={dayItem.activities}
                        onChange={(e) => handleItineraryChange(idx, 'activities', e.target.value)}
                        className="w-full px-2.5 py-1.5 border rounded-lg text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions and Exclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    What's Included (one per line) *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.included}
                    onChange={(e) => setFormData({ ...formData, included: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    What's Excluded (one per line) *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.excluded}
                    onChange={(e) => setFormData({ ...formData, excluded: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-gold-500 font-sans"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-maroon-800 hover:bg-maroon-900 text-gold-200 px-6 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all disabled:opacity-75"
                >
                  {submitting ? 'Saving Package...' : isEditing ? 'Update Package' : 'Publish Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
