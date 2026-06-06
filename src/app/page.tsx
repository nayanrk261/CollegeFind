"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  IndianRupee,
  ArrowRight,
  SlidersHorizontal,
  BarChart2,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Briefcase,
  Sparkles,
  RefreshCw,
  Award,
  Info
} from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import RatingStars from "@/components/ui/RatingStars";

interface College {
  id: number;
  name: string;
  location: string;
  state: string;
  fees: number;
  rating: number;
  overview: string;
  courses: string[];
  placements: {
    avgPackage: number;
    highestPackage: number;
    topRecruiters: string[];
  };
  reviews: unknown[];
}

export default function Home() {
  const { selectedIds, addToCompare, removeFromCompare, isCompared, clearCompare } = useCompare();

  // State variables for listings
  const [colleges, setColleges] = useState<College[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters State
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [maxFeesInput, setMaxFeesInput] = useState("600000");
  const [maxFeesQuery, setMaxFeesQuery] = useState(600000);
  const [minRating, setMinRating] = useState(0);

  // Compare tray full data
  const [compareColleges, setCompareColleges] = useState<College[]>([]);

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mobile filters toggle
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // List of states for the filter (derived or static)
  const statesList = [
    "Delhi",
    "Karnataka",
    "Maharashtra",
    "Rajasthan",
    "Tamil Nadu",
    "West Bengal"
  ];

  // Helper to show a temporary toast message
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Fetch colleges list from API
  const fetchColleges = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("search", searchQuery);
      if (selectedState) params.append("state", selectedState);
      if (maxFeesQuery < 600000) params.append("maxFees", maxFeesQuery.toString());
      if (minRating > 0) params.append("minRating", minRating.toString());
      params.append("page", page.toString());
      params.append("limit", "6");

      const res = await fetch(`/api/colleges?${params.toString()}`);
      if (!res.ok) {
        throw new Error("Failed to fetch college list");
      }
      const data = await res.json();
      setColleges(data.colleges || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedState, maxFeesQuery, minRating, page]);

  // Debounced search / slider inputs
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(searchInput);
    }, 400);
    return () => clearTimeout(handler);
  }, [searchInput]);

  useEffect(() => {
    const feesNum = parseInt(maxFeesInput, 10);
    const handler = setTimeout(() => {
      setMaxFeesQuery(isNaN(feesNum) ? 600000 : feesNum);
    }, 400);
    return () => clearTimeout(handler);
  }, [maxFeesInput]);

  // Trigger fetch when query parameters or page changes
  useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedState, maxFeesQuery, minRating]);

  // Fetch full details of selected colleges for the compare bar
  useEffect(() => {
    const fetchCompareDetails = async () => {
      if (selectedIds.length === 0) {
        setCompareColleges([]);
        return;
      }
      try {
        const res = await fetch(`/api/colleges/compare?ids=${selectedIds.join(",")}`);
        if (res.ok) {
          const data = await res.json();
          setCompareColleges(data);
        }
      } catch (err) {
        console.error("Error fetching compare details:", err);
      }
    };
    fetchCompareDetails();
  }, [selectedIds]);

  const handleCompareClick = (id: number, name: string) => {
    if (isCompared(id)) {
      removeFromCompare(id);
      triggerToast(`Removed ${name} from comparison.`);
    } else {
      const success = addToCompare(id);
      if (success) {
        triggerToast(`Added ${name} to comparison list.`);
      } else {
        triggerToast("You can only compare a maximum of 3 colleges side-by-side.");
      }
    }
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setSelectedState("");
    setMaxFeesInput("600000");
    setMinRating(0);
    triggerToast("Filters reset to default.");
  };

  const formatLPA = (amount: number) => {
    // Packages are in INR per annum. e.g. 21,80,000 -> 21.8 LPA
    // or if it is >= 1 Crore: e.g. 1,60,00,000 -> 1.6 Cr
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(amount / 100000).toFixed(1)} LPA`;
  };

  const formatFees = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  // Helper to get initials / bg gradient for college avatar card
  const getAvatarStyles = (id: number) => {
    const colors = [
      "from-blue-600 to-indigo-600",
      "from-purple-600 to-pink-600",
      "from-emerald-600 to-teal-600",
      "from-amber-500 to-orange-600",
      "from-cyan-500 to-blue-600",
      "from-fuchsia-600 to-purple-700"
    ];
    return colors[id % colors.length];
  };

  return (
    <div className="relative min-h-screen bg-slate-50/50 pb-24 hero-gradient">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden py-16 md:py-20 border-b border-slate-200/50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-6 animate-fade-in">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Discover your future today</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight leading-none mb-6">
            Find the Best <span className="gradient-text">Engineering College</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
            Search, filter, and compare top tier institutions in India. Get direct insights on placements, fees, courses, and real student reviews.
          </p>

          {/* Core Search Bar in Hero */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-accent-500/20 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center bg-white border border-slate-200/80 rounded-2xl p-2 shadow-xl">
              <Search className="h-6 w-6 text-slate-400 ml-3 flex-shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by college name, city, state, or course..."
                className="w-full pl-3 pr-4 py-3 bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none font-medium text-base sm:text-lg"
              />
              {searchInput && (
                <button
                  onClick={() => setSearchInput("")}
                  className="p-1 hover:bg-slate-100 rounded-full mr-2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex justify-center space-x-8 mt-8 text-sm font-semibold text-slate-500">
            <div>
              <span className="text-brand-600 font-bold text-lg">10+</span> Institutions
            </div>
            <div>
              <span className="text-accent-500 font-bold text-lg">₹1.6 Cr</span> Max Package
            </div>
            <div>
              <span className="text-amber-500 font-bold text-lg">4.0+</span> Top Ratings
            </div>
          </div>
        </div>
      </section>

      {/* Main Discover Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="sticky top-20 glass rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h2 className="font-display font-bold text-slate-800 text-lg flex items-center space-x-2">
                  <SlidersHorizontal className="h-5 w-5 text-brand-600" />
                  <span>Filter Options</span>
                </h2>
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center space-x-1"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Reset All</span>
                </button>
              </div>

              {/* State Filter */}
              <div className="py-5 border-b border-slate-200">
                <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                  Select State
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 focus:outline-none transition-all"
                >
                  <option value="">All States</option>
                  {statesList.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Max Fees Filter */}
              <div className="py-5 border-b border-slate-200">
                <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
                  <span>Max Annual Fees</span>
                  <span className="text-brand-600">
                    {parseInt(maxFeesInput, 10) >= 600000
                      ? "Any Fees"
                      : `₹${(parseInt(maxFeesInput, 10) / 100000).toFixed(1)} Lakhs`}
                  </span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="600000"
                  step="20000"
                  value={maxFeesInput}
                  onChange={(e) => setMaxFeesInput(e.target.value)}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600 focus:outline-none"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>₹10,000</span>
                  <span>₹6 Lakhs</span>
                </div>
              </div>

              {/* Min Rating Filter */}
              <div className="py-5">
                <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                  Minimum Rating
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 4.0, 4.3, 4.5].map((ratingVal) => (
                    <button
                      key={ratingVal}
                      onClick={() => setMinRating(ratingVal)}
                      className={`py-2 px-1 text-xs rounded-xl font-bold border transition-all ${
                        minRating === ratingVal
                          ? "bg-brand-50 border-brand-500 text-brand-700 shadow-sm"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {ratingVal === 0 ? "Any" : `${ratingVal}★`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Colleges Grid */}
          <div className="lg:col-span-3 space-y-6">
            {/* Header & Mobile filter triggers */}
            <div className="flex items-center justify-between pb-2">
              <p className="text-slate-600 font-medium">
                {loading ? (
                  <span>Searching colleges...</span>
                ) : (
                  <span>
                    Found <strong className="text-slate-900">{total}</strong> engineering colleges
                  </span>
                )}
              </p>

              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center space-x-1.5 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all shadow-sm"
              >
                <SlidersHorizontal className="h-4 w-4 text-brand-600" />
                <span>Filters</span>
              </button>
            </div>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm flex items-start space-x-2">
                <Info className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Oops! Something went wrong.</p>
                  <p>{error}</p>
                </div>
              </div>
            )}

            {/* Colleges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading ? (
                // Skeletons
                Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 animate-pulse shadow-sm"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="h-14 w-14 rounded-2xl bg-slate-200"></div>
                      <div className="space-y-2 flex-grow">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="h-3 bg-slate-200 rounded w-full"></div>
                    <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <div className="h-10 bg-slate-200 rounded-xl"></div>
                      <div className="h-10 bg-slate-200 rounded-xl"></div>
                    </div>
                  </div>
                ))
              ) : colleges.length === 0 ? (
                // Empty state
                <div className="col-span-full py-16 text-center bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
                  <div className="inline-flex p-4 bg-slate-50 text-slate-400 rounded-full">
                    <Search className="h-8 w-8" />
                  </div>
                  <h3 className="font-display font-bold text-slate-800 text-xl">No Colleges Found</h3>
                  <p className="text-slate-500 max-w-sm mx-auto text-sm leading-relaxed">
                    Try adjusting your keywords, widening your fee ranges, or lowering the minimum rating.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-5 py-2 bg-brand-600 text-white rounded-xl text-sm font-semibold hover:bg-brand-700 transition shadow-md"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                colleges.map((college) => {
                  const avatarStyles = getAvatarStyles(college.id);
                  const isItemCompared = isCompared(college.id);
                  return (
                    <div
                      key={college.id}
                      className="group relative bg-white border border-slate-200 hover:border-brand-300 hover:shadow-xl rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        {/* Upper Section (Logo + Basic info) */}
                        <div className="flex items-start justify-between space-x-3">
                          <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${avatarStyles} flex items-center justify-center text-white font-display font-extrabold text-base flex-shrink-0 shadow-md`}>
                            {college.name
                              .split(" ")
                              .filter((w) => w.length > 2 && !w.includes("("))
                              .slice(0, 3)
                              .map((w) => w[0].toUpperCase())
                              .join("")}
                          </div>
                          <div className="flex-grow min-w-0">
                            <h3 className="font-display font-bold text-slate-900 leading-snug group-hover:text-brand-600 transition-colors line-clamp-2">
                              {college.name}
                            </h3>
                            <div className="flex items-center text-slate-500 text-xs mt-1.5 font-medium">
                              <MapPin className="h-3.5 w-3.5 mr-1 flex-shrink-0 text-slate-400" />
                              <span className="truncate">
                                {college.location}, {college.state}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Rating Component */}
                        <div className="flex items-center justify-between py-1 bg-slate-50/50 px-3 rounded-xl border border-slate-100">
                          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Rating</span>
                          <RatingStars rating={college.rating} />
                        </div>

                        {/* Placements Badges */}
                        <div className="grid grid-cols-2 gap-2 bg-gradient-to-tr from-slate-50 to-indigo-50/20 p-3 rounded-xl border border-slate-200/50">
                          <div className="space-y-0.5">
                            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center">
                              <Briefcase className="h-3 w-3 mr-1 text-slate-400" />
                              Average Lpa
                            </span>
                            <span className="text-sm font-bold text-slate-800">
                              {formatLPA(college.placements.avgPackage)}
                            </span>
                          </div>
                          <div className="space-y-0.5 border-l border-slate-200 pl-3">
                            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center">
                              <Award className="h-3 w-3 mr-1 text-slate-400" />
                              Highest Lpa
                            </span>
                            <span className="text-sm font-bold text-brand-600">
                              {formatLPA(college.placements.highestPackage)}
                            </span>
                          </div>
                        </div>

                        {/* Annual Fees */}
                        <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-slate-500 flex items-center">
                            <IndianRupee className="h-4 w-4 mr-0.5 text-slate-400" />
                            Annual Fees:
                          </span>
                          <span className="font-bold text-slate-900">
                            {formatFees(college.fees)}
                          </span>
                        </div>

                        {/* Course Tags */}
                        <div className="space-y-1">
                          <div className="flex items-center text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            <BookOpen className="h-3.5 w-3.5 mr-1" />
                            <span>Featured Programs</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {college.courses.slice(0, 3).map((course, idx) => (
                              <span
                                key={idx}
                                className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md truncate max-w-[120px]"
                              >
                                {course}
                              </span>
                            ))}
                            {college.courses.length > 3 && (
                              <span className="bg-brand-50 text-brand-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                                +{college.courses.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="grid grid-cols-2 gap-3 pt-6 mt-4 border-t border-slate-100">
                        <button
                          onClick={() => handleCompareClick(college.id, college.name)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 border ${
                            isItemCompared
                              ? "bg-accent-500 border-accent-500 text-white shadow-md hover:bg-accent-600"
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                          }`}
                        >
                          <BarChart2 className="h-3.5 w-3.5" />
                          <span>{isItemCompared ? "Added" : "Compare"}</span>
                        </button>

                        <Link
                          href={`/colleges/${college.id}`}
                          className="py-2 px-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1 shadow-sm hover:shadow-md"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination Controls */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-slate-200 pt-6 mt-8">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="flex items-center space-x-1 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-semibold text-slate-700 transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                <div className="text-sm text-slate-500 font-medium">
                  Page <strong className="text-slate-800">{page}</strong> of{" "}
                  <strong className="text-slate-800">{totalPages}</strong>
                </div>

                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="flex items-center space-x-1 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl text-sm font-semibold text-slate-700 transition"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Floating Compare Tray / Bar */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl p-4 md:p-5 transition-all duration-300 animate-in slide-in-from-bottom-2">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5 flex-wrap justify-center">
              <div className="flex items-center space-x-2 text-slate-800">
                <div className="p-1.5 bg-accent-50 text-accent-600 rounded-lg">
                  <BarChart2 className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold tracking-tight">Compare Colleges</h4>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    {selectedIds.length} of 3 selected
                  </p>
                </div>
              </div>

              {/* Miniature Selected College Chips */}
              <div className="flex items-center space-x-3 flex-wrap justify-center mt-2 sm:mt-0">
                {compareColleges.map((col) => (
                  <div
                    key={col.id}
                    className="flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 shadow-sm animate-scale-in"
                  >
                    <span className="truncate max-w-[150px]">{col.name}</span>
                    <button
                      onClick={() => handleCompareClick(col.id, col.name)}
                      className="p-0.5 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

                {Array.from({ length: 3 - selectedIds.length }).map((_, i) => (
                  <div
                    key={i}
                    className="border border-dashed border-slate-300 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 flex items-center justify-center bg-slate-50/20"
                  >
                    Select college
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
              <button
                onClick={clearCompare}
                className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-700 transition"
              >
                Clear All
              </button>

              <Link
                href="/compare"
                className="flex items-center justify-center space-x-1.5 px-6 py-2.5 bg-gradient-to-r from-brand-600 to-accent-500 text-white rounded-xl text-xs font-bold hover:from-brand-700 hover:to-accent-600 transition shadow-md w-full md:w-auto"
              >
                <span>Compare Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Filters Drawer Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setShowMobileFilters(false)}></div>

          <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
            <div className="w-screen max-w-md bg-white shadow-xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
              
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h3 className="font-display font-bold text-slate-800 text-lg flex items-center space-x-2">
                  <SlidersHorizontal className="h-5 w-5 text-brand-600" />
                  <span>Filters</span>
                </h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                {/* State */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Select State
                  </label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 focus:outline-none transition-all"
                  >
                    <option value="">All States</option>
                    {statesList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Fees */}
                <div>
                  <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
                    <span>Max Annual Fees</span>
                    <span className="text-brand-600">
                      {parseInt(maxFeesInput, 10) >= 600000
                        ? "Any Fees"
                        : `₹${(parseInt(maxFeesInput, 10) / 100000).toFixed(1)} Lakhs`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="600000"
                    step="20000"
                    value={maxFeesInput}
                    onChange={(e) => setMaxFeesInput(e.target.value)}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>₹10,000</span>
                    <span>₹6 Lakhs</span>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Minimum Rating
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 4.0, 4.3, 4.5].map((ratingVal) => (
                      <button
                        key={ratingVal}
                        onClick={() => setMinRating(ratingVal)}
                        className={`py-2.5 text-xs rounded-xl font-bold border transition-all ${
                          minRating === ratingVal
                            ? "bg-brand-50 border-brand-500 text-brand-700 shadow-sm"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {ratingVal === 0 ? "Any" : `${ratingVal}★`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-5 border-t border-slate-100 bg-slate-50 flex space-x-3">
                <button
                  onClick={() => {
                    handleResetFilters();
                    setShowMobileFilters(false);
                  }}
                  className="flex-1 py-3 border border-slate-200 text-slate-700 bg-white rounded-xl text-sm font-bold hover:bg-slate-50 transition shadow-sm"
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 py-3 bg-brand-600 text-white rounded-xl text-sm font-bold hover:bg-brand-700 transition shadow-md"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Simple Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white font-medium px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 text-xs md:text-sm animate-fade-in border border-slate-800">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
