import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Sparkles, SlidersHorizontal, RefreshCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import client from '../../api/client';
import PackageCard from '../../components/common/PackageCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('default');

  // --- PAGINATION STATES ---
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 9; // Ek page pe 9 packages (3x3 grid)

  const categories = [
    'All',
    'Kashi Special',
    'Ramayana Circuit',
    'Shaktipeeth Yatra',
    'Jyotirlinga Darshan',
    'Heritage & Culture',
    'Weekend Spiritual',
    'Rituals & Pind Daan'
  ];

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError('');

      // Backend ko page aur limit bhejo
      const params = { page: currentPage, limit: limit };
      
      if (selectedCategory && selectedCategory !== 'All') {
        params.category = selectedCategory;
      }
      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }
      if (selectedSort && selectedSort !== 'default') {
        params.sort = selectedSort;
      }

      const res = await client.get('/packages', { params });
      
      if (res.data && res.data.packages) {
        setPackages(res.data.packages);
        setTotalPages(res.data.totalPages || 1); // Total pages set karo
      } else {
        setPackages([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error('Failed to load packages:', err);
      setError('Unable to load packages from the database. Please ensure the backend server is running.');
      setPackages([]);
    } finally {
      setLoading(false);
    }
  };

  // Jab bhi page, category ya sort change hoga, fetch chalega
  useEffect(() => {
    fetchPackages();
  }, [selectedCategory, selectedSort, currentPage]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Search karne pe wapas page 1 pe jao
    fetchPackages();
  };

  // Category change hone pe page reset karo
  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1); 
  };

  // Sort change hone pe page reset karo
  const handleSortChange = (e) => {
    setSelectedSort(e.target.value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSort('default');
    setCurrentPage(1); // Reset pe page 1
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 rounded-3xl p-8 sm:p-12 text-cream-100 shadow-xl border-2 border-gold-400 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 bg-[radial-gradient(#D4A017_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Divine Itineraries</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Sacred Yatra Packages
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
              Explore authentic spiritual pilgrimages covering Kashi, Ayodhya, Prayagraj, Vindhyachal, Chitrakoot, Ujjain, and holy Jyotirlingas with complete peace of mind.
            </p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gold-200 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by package name, shrine, or destination..."
                className="w-full pl-10 pr-24 py-2.5 text-sm border border-stone-300 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-maroon-700 hover:bg-maroon-800 text-gold-200 px-4 text-xs font-semibold rounded-lg transition-colors"
              >
                Search
              </button>
            </form>

            {/* Price Sort Dropdown */}
            <div className="flex items-center space-x-2 w-full md:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-stone-500 shrink-0" />
              <select
                value={selectedSort}
                onChange={handleSortChange}
                className="w-full md:w-auto text-sm border border-stone-300 rounded-xl px-3 py-2.5 bg-white text-stone-700 focus:outline-none focus:border-gold-500"
              >
                <option value="default">Sort by: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="featured">Featured First</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
            <span className="text-xs font-semibold text-stone-500 shrink-0 flex items-center mr-1">
              <Filter className="w-3.5 h-3.5 mr-1" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-maroon-800 text-gold-200 font-semibold shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-gold-100/70 hover:text-maroon-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Packages Grid or Empty State */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingSpinner text="Fetching verified Yatra packages from database..." />
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center max-w-lg mx-auto">
            <p className="text-red-700 font-medium mb-3">{error}</p>
            <button
              onClick={fetchPackages}
              className="inline-flex items-center space-x-2 bg-maroon-700 text-white px-4 py-2 rounded-lg text-xs font-semibold"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : packages.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-stone-600 font-medium">
                Showing <span className="font-bold text-maroon-900">{packages.length}</span> pilgrimage itineraries
                {totalPages > 1 && <span className="ml-1 text-stone-500">(Page {currentPage} of {totalPages})</span>}
              </p>
              {(searchQuery || selectedCategory !== 'All' || selectedSort !== 'default') && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-maroon-700 hover:underline font-semibold"
                >
                  Clear all filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} />
              ))}
            </div>

            {/* ========================================= */}
            {/* PAGINATION BUTTONS (Naya Section) */}
            {/* ========================================= */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-4 mt-12 mb-8">
                <button 
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} 
                  disabled={currentPage === 1}
                  className={`flex items-center space-x-1 px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all ${
                    currentPage === 1 
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
                      : 'bg-maroon-800 text-gold-200 hover:bg-maroon-900'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                
                <span className="text-sm font-semibold text-stone-700">
                  Page {currentPage} of {totalPages}
                </span>
                
                <button 
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} 
                  disabled={currentPage === totalPages}
                  className={`flex items-center space-x-1 px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all ${
                    currentPage === totalPages 
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
                      : 'bg-maroon-800 text-gold-200 hover:bg-maroon-900'
                  }`}
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl p-12 text-center border border-gold-200 max-w-lg mx-auto shadow-sm my-8">
            <div className="w-16 h-16 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gold-600" />
            </div>
            <h3 className="font-playfair font-bold text-2xl text-maroon-900 mb-2">
              No Packages Found
            </h3>
            <p className="text-stone-600 text-sm mb-6 leading-relaxed">
              We couldn't find any packages matching your selected filters. Try searching for a different destination or clear your filter criteria.
            </p>
            <button
              onClick={handleResetFilters}
              className="bg-maroon-700 hover:bg-maroon-800 text-gold-200 font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}