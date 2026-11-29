import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Sparkles, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const isSessionExpired = queryParams.get('expired') === 'true';

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || 'Invalid credentials. Please verify email and password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Spiritual Texture Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 filter grayscale contrast-125"
        style={{
          backgroundImage: `url('/images/assi-ghat-ganga-aarti.jpg')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-maroon-950/90 to-stone-950" />

      <div className="relative z-10 max-w-md w-full bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-gold-400">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-maroon-800 to-saffron-500 text-gold-200 flex items-center justify-center mx-auto mb-3 shadow-lg border-2 border-gold-400">
            <span className="font-playfair text-2xl font-bold">ॐ</span>
          </div>
          <span className="text-[11px] uppercase tracking-widest font-bold text-gold-800 bg-gold-100 px-3 py-1 rounded-full border border-gold-300">
            Authorized Personnel Only
          </span>
          <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900 mt-3">
            Admin Command Center
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Make You Kashi Trip Management Console
          </p>
        </div>

        {isSessionExpired && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Your session has expired. Please log in again.</span>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Admin Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Secret Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-maroon-700 via-maroon-800 to-maroon-900 hover:from-maroon-800 hover:to-black text-gold-200 font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm disabled:opacity-75 border border-gold-400/40"
          >
            {loading ? (
              <span>Authenticating with Kashi Core...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Sign In to Admin Portal</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-xs text-maroon-800 hover:text-maroon-950 hover:underline font-semibold"
          >
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}

