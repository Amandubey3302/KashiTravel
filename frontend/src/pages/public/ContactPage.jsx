import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Sparkles, Clock, MessageSquare, User } from 'lucide-react';
import client from '../../api/client';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    packageInterest: 'Custom Yatra Planning',
    message: ''
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your full name.';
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
      errors.message = 'Please describe your pilgrimage requirement.';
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
      setFormData({
        name: '',
        phone: '',
        email: '',
        packageInterest: 'Custom Yatra Planning',
        message: ''
      });
    } catch (err) {
      console.error('Inquiry error:', err);
      setError(err.response?.data?.message || 'Unable to submit your message. Please call our 24/7 helpline.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 rounded-3xl p-8 sm:p-12 text-cream-100 shadow-xl border-2 border-gold-400">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>We Are Here To Serve</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Contact Our Kashi Yatra Desk
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
              Have questions regarding temple darshan timings, boat bookings, or custom family pilgrimage itineraries? Our local team is available around the clock.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200 space-y-6">
              <h3 className="font-playfair font-bold text-2xl text-maroon-900 pb-3 border-b border-gold-100">
                Pilgrimage Head Office
              </h3>

              <div className="space-y-4 text-sm text-stone-700">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                    <MapPin className="w-5 h-5 text-saffron-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-maroon-950">Address in Kashi</h5>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      Dashashwamedh Main Road, Near Shri Kashi Vishwanath Corridor Gate No. 4, Varanasi, Uttar Pradesh - 221001
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                    <Phone className="w-5 h-5 text-saffron-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-maroon-950">24/7 Pilgrim Helplines</h5>
                    <p className="text-xs text-stone-600 mt-0.5">
                      <a href="tel:+63911 23302" className="text-maroon-800 font-semibold hover:underline block">
                        +91 63911 23302
                      </a>
                      <a href="tel:+9163911 23302" className="text-maroon-800 font-semibold hover:underline block">
                        +91 94500 22026
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                    <Mail className="w-5 h-5 text-saffron-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-maroon-950">Email Inquiries</h5>
                    <p className="text-xs text-stone-600 mt-0.5">
                      <a href="mailto:makeyourkashitrip@gmail.com" className="hover:underline">
                        makeyourkashitrip@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-800 flex items-center justify-center shrink-0 border border-gold-300">
                    <Clock className="w-5 h-5 text-saffron-600" />
                  </div>
                  <div>
                    <h5 className="font-bold text-maroon-950">Operating Hours</h5>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Temple Desk Open: 04:30 AM to 11:00 PM (Daily)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Pilgrim Desk Image */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-gold-300 h-44 relative">
              <img
                src="/images/assi-ghat-ganga-aarti.jpg"
                alt="Dashashwamedh and Assi Ghat in Kashi"
                onError={(e) => {
                  e.currentTarget.src = '/images/assi-ghat-ganga-aarti.jpg';
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-transparent to-transparent flex items-end p-4">
                <p className="text-xs font-semibold text-gold-200">
                  Located near Gate 4, Shri Kashi Vishwanath Dham
                </p>
              </div>
            </div>

            {/* Blessing Box */}
            <div className="bg-maroon-900 rounded-3xl p-6 text-cream-100 border border-gold-400 text-center space-y-2">
              <span className="font-playfair text-lg font-bold text-gold-300 block">
                हर हर महादेव • ॐ नमः शिवाय
              </span>
              <p className="text-xs text-stone-300">
                May your sacred pilgrimage wash away all grief and usher in eternal peace and prosperity.
              </p>
            </div>
          </div>

          {/* Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-gold-200">
              <h3 className="font-playfair font-bold text-2xl text-maroon-900 mb-2">
                Send Us a Sacred Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mb-6">
                Fill this form and our senior Yatra manager will get in touch with you promptly.
              </p>

              {success ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                  <h4 className="font-playfair font-bold text-xl text-emerald-900">
                    हर हर महादेव! Inquiry Received Successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                    Thank you for reaching out to Make You Kashi Trip. Our coordinator will contact you shortly with customized guidance.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 bg-emerald-700 text-white px-5 py-2 rounded-xl text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' });
                        }}
                        placeholder="e.g. Anand Vardhan"
                        className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl focus:outline-none ${
                          fieldErrors.name ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {fieldErrors.name && (
                      <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Contact Phone / WhatsApp (10 digits) *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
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
                          className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl focus:outline-none ${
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
                        <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                          }}
                          placeholder="anand@example.com"
                          className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl focus:outline-none ${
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
                      Subject / Yatra of Interest
                    </label>
                    <input
                      type="text"
                      value={formData.packageInterest}
                      onChange={(e) => setFormData({ ...formData, packageInterest: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Your Detailed Requirement / Message *
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: '' });
                        }}
                        placeholder="Tell us about dates, number of pilgrims, senior citizens requiring assistance, hotel preferences, or special puja requests..."
                        className={`w-full pl-9 pr-3 py-2.5 text-sm border rounded-xl focus:outline-none resize-none ${
                          fieldErrors.message ? 'border-red-500 bg-red-50/20' : 'border-stone-300 focus:border-gold-500'
                        }`}
                      />
                    </div>
                    {fieldErrors.message && (
                      <p className="text-red-600 text-[11px] mt-1 font-medium">{fieldErrors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-maroon-700 via-maroon-800 to-maroon-900 hover:from-maroon-800 hover:to-black text-gold-200 font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-75 border border-gold-400/30"
                  >
                    {submitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-gold-300" />
                        <span>Send Yatra Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
