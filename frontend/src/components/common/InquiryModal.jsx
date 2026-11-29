import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2, Phone, User, Mail, MessageSquare } from 'lucide-react';
import client from '../../api/client';

export default function InquiryModal({ isOpen, onClose, defaultPackageName = 'General Yatra Inquiry' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    packageInterest: defaultPackageName
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }

    const cleanPhone = formData.phone.trim().replace(/\D/g, '');
    if (!cleanPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!/^[0-9]{10}$/.test(cleanPhone)) {
      errors.phone = 'Phone number must be exactly 10 digits.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && formData.email.trim() && !emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      errors.message = 'Please enter your message or requirement.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await client.post('/inquiries', {
        ...formData,
        phone: cleanPhone,
        email: formData.email.trim()
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: '',
          packageInterest: defaultPackageName
        });
      }, 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit inquiry. Please call our 24/7 helpline.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-gold-400 relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-maroon-900 to-maroon-800 text-cream-100 p-5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-cream-200 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sacred Yatra Assistance</span>
          </div>
          <h3 className="font-playfair text-xl font-bold text-gold-100">
            Pilgrimage Inquiry & Customization
          </h3>
          <p className="text-xs text-cream-200/80 mt-1">
            Connect with our verified Varanasi Vedic Yatra coordinators.
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
              <h4 className="font-playfair font-bold text-xl text-maroon-900">
                हर हर महादेव! Your Inquiry is Received
              </h4>
              <p className="text-sm text-stone-600 max-w-sm mx-auto">
                Our pilgrim coordinator will call you within 30 minutes with personalized itinerary recommendations.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Your Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
                    }}
                    placeholder="e.g. Ramesh Chandra Sharma"
                    className={`w-full pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none ${
                      fieldErrors.name ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                    }`}
                  />
                </div>
                {fieldErrors.name && (
                  <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Phone / WhatsApp (10 digits) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setFormData({ ...formData, phone: val });
                        if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: '' });
                      }}
                      placeholder="9876543210"
                      className={`w-full pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none ${
                        fieldErrors.phone ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                      }`}
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                      }}
                      placeholder="ramesh@example.com"
                      className={`w-full pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none ${
                        fieldErrors.email ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                      }`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Yatra Package of Interest
                </label>
                <input
                  type="text"
                  value={formData.packageInterest}
                  onChange={(e) => setFormData({ ...formData, packageInterest: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg bg-stone-50 focus:outline-none focus:border-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Your Requirements / Tentative Dates *
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: '' });
                    }}
                    placeholder="Travel dates, number of pilgrims (seniors, kids), preferred hotel category..."
                    className={`w-full pl-9 pr-3 py-2 text-sm border rounded-lg focus:outline-none resize-none ${
                      fieldErrors.message ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                    }`}
                  />
                </div>
                {fieldErrors.message && (
                  <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-maroon-700 to-maroon-800 hover:from-maroon-800 hover:to-maroon-900 text-gold-100 font-semibold py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-70"
                >
                  {submitting ? (
                    <span>Submitting Divine Request...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-gold-300" />
                      <span>Request Free Yatra Consultation</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
