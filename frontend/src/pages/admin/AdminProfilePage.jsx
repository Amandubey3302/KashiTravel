import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UserCog,
  Mail,
  Phone,
  Lock,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Save,
  KeyRound,
  Sparkles,
  Info
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import client from '../../api/client';
import { updateProfile, getProfile } from '../../api/admin';

export default function AdminProfilePage() {
  const { admin, updateAdminUser, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    phone: admin?.phone || '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [redirectNotice, setRedirectNotice] = useState(false);

  // Fetch fresh profile data on component mount
  useEffect(() => {
    let isMounted = true;
    const loadCurrentProfile = async () => {
      try {
        const res = await getProfile();
        if (isMounted && res && res.admin) {
          setFormData((prev) => ({
            ...prev,
            name: res.admin.name || '',
            email: res.admin.email || '',
            phone: res.admin.phone || ''
          }));
          updateAdminUser(res.admin);
        }
      } catch (err) {
        console.warn('Could not refresh profile from server, using cached session data:', err);
      } finally {
        if (isMounted) setInitialLoading(false);
      }
    };

    loadCurrentProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear notifications on user interaction
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setRedirectNotice(false);

    // Form Validations
    if (!formData.name.trim()) {
      setErrorMessage('Full name is required.');
      return;
    }

    if (!formData.email.trim()) {
      setErrorMessage('Email address is required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (formData.phone && formData.phone.trim()) {
      const phoneDigits = formData.phone.trim().replace(/\D/g, '');
      if (phoneDigits.length !== 10) {
        setErrorMessage('Phone number must be exactly 10 digits.');
        return;
      }
    }

    // Password validation if entered
    if (formData.password) {
      if (formData.password.length < 6) {
        setErrorMessage('New password must be at least 6 characters long.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setErrorMessage('Password and confirmation do not match.');
        return;
      }
    }

    setLoading(true);

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim()
      };

      if (formData.password.trim()) {
        payload.password = formData.password.trim();
      }

      // Check whether security credentials changed
      const emailChanged = admin?.email && formData.email.trim().toLowerCase() !== admin.email.toLowerCase();
      const passwordChanged = Boolean(formData.password.trim());

      const res = await updateProfile(payload);

      if (res && res.success) {
        const updatedAdmin = res.admin;
        setSuccessMessage('Profile updated successfully!');

        // If credentials (email or password) changed, require re-login
        if (emailChanged || passwordChanged) {
          setRedirectNotice(true);
          setTimeout(() => {
            logout();
            navigate('/admin/login', { replace: true });
          }, 2000);
        } else {
          // Update context without requiring re-login
          updateAdminUser(updatedAdmin);
          setFormData((prev) => ({
            ...prev,
            password: '',
            confirmPassword: ''
          }));
        }
      } else {
        setErrorMessage(res?.message || 'Failed to update profile. Please try again.');
      }
    } catch (err) {
      console.error('Profile update error:', err);
      setErrorMessage(
        err.response?.data?.message || err.message || 'An error occurred while updating profile.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gold-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-maroon-800 to-saffron-600 text-gold-200 flex items-center justify-center shadow-md border-2 border-gold-400">
              <UserCog className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-maroon-950">
                  Profile Settings
                </h1>
                <span className="bg-gold-100 text-gold-900 border border-gold-300 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Admin
                </span>
              </div>
              <p className="text-stone-500 text-sm mt-1">
                Manage your credentials, personal details, and account security
              </p>
            </div>
          </div>

          <div className="text-xs text-stone-500 bg-stone-50 p-3 rounded-xl border border-stone-200 sm:text-right">
            <p className="font-semibold text-stone-700">Account ID</p>
            <p className="font-mono text-[11px] text-stone-500">{admin?.id || 'Primary Admin'}</p>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-sm flex items-start space-x-3 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold">{successMessage}</p>
            {redirectNotice && (
              <p className="text-xs text-emerald-700 mt-1">
                Security credentials were updated. Redirecting to login page in a moment...
              </p>
            )}
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-300 rounded-2xl text-red-800 text-sm flex items-start space-x-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="font-medium">{errorMessage}</p>
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-200 space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <h2 className="font-playfair text-xl font-bold text-maroon-900 flex items-center space-x-2">
              <User className="w-5 h-5 text-gold-600" />
              <span>Personal Information</span>
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
              Update the name and contact details associated with this account.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Baba Kashi Admin"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@example.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white"
                />
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Changing your email requires signing back in with your new email.
              </p>
            </div>

            {/* Phone Number */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Phone Number (WhatsApp Direct)
              </label>
              <div className="relative max-w-md">
                <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  name="phone"
                  maxLength={10}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number (e.g. 8896285302)"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white font-mono"
                />
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Used for system notices and high-priority booking escalations.
              </p>
            </div>
          </div>
        </div>

        {/* Security & Password Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-200 space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <h2 className="font-playfair text-xl font-bold text-maroon-900 flex items-center space-x-2">
              <KeyRound className="w-5 h-5 text-gold-600" />
              <span>Security & Password</span>
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
              Leave these fields blank if you do not wish to change your current password.
            </p>
          </div>

          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 flex items-start space-x-3 text-xs text-amber-800">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              For security, changing your password will terminate all active sessions and prompt you to log in again with the new password.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* New Password */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                New Password (Optional)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Leave blank to keep unchanged"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white"
                />
              </div>
              <p className="text-[11px] text-stone-500 mt-1">Minimum 6 characters.</p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat new password"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setFormData({
                name: admin?.name || '',
                email: admin?.email || '',
                phone: admin?.phone || '',
                password: '',
                confirmPassword: ''
              });
              setErrorMessage('');
              setSuccessMessage('');
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-sm font-semibold hover:bg-stone-50 transition-colors"
          >
            Reset Changes
          </button>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto bg-gradient-to-r from-maroon-800 to-maroon-900 hover:from-maroon-900 hover:to-black text-gold-200 font-bold px-7 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-60 border border-gold-400/40"
          >
            {loading ? (
              <span>Updating Profile...</span>
            ) : (
              <>
                <Save className="w-4 h-4 text-gold-400" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

