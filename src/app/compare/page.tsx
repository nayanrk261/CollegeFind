"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  BarChart2,
  PlusCircle,
  X,
  MapPin,
  Briefcase,
  ArrowLeft,
  ArrowRight,
  Search,
  Sparkles,
  Award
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
}

export default function ComparePage() {
  const { selectedIds, removeFromCompare, addToCompare, clearCompare } = useCompare();
  
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search/Add autocomplete states
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<College[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Fetch full details of the compared colleges
  const fetchComparedDetails = useCallback(async () => {
    if (selectedIds.length === 0) {
      setColleges([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/colleges/compare?ids=${selectedIds.join(",")}`);
      if (res.ok) {
        const data = await res.json();
        setColleges(data);
      }
    } catch (e) {
      console.error("Failed to load compared colleges details:", e);
    } finally {
      setLoading(false);
    }
  }, [selectedIds]);

  useEffect(() => {
    fetchComparedDetails();
  }, [fetchComparedDetails]);

  // Handle autocomplete searches to add a college
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    const handler = setTimeout(async () => {
      try {
        const res = await fetch(`/api/colleges?search=${searchQuery}&limit=5`);
        if (res.ok) {
          const data = await res.json();
          // Filter out colleges already in comparison
          const filtered = (data.colleges || []).filter(
            (c: College) => !selectedIds.includes(c.id)
          );
          setSearchResults(filtered);
        }
      } catch (err) {
        console.error("Failed to fetch autocomplete list", err);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery, selectedIds]);

  const handleAddCollege = (college: College) => {
    const added = addToCompare(college.id);
    if (added) {
      triggerToast(`Added ${college.name} to comparison.`);
      setSearchQuery("");
      setShowDropdown(false);
    } else {
      triggerToast("You can only compare a maximum of 3 colleges side-by-side.");
    }
  };

  const formatLPA = (amount: number) => {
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

  // Predefined background gradients for card avatars
  const getAvatarStyles = (id: number) => {
    const colors = [
      "from-blue-600 to-indigo-600",
      "from-purple-600 to-pink-600",
      "from-emerald-600 to-teal-600",
      "from-amber-500 to-orange-600",
      "from-cyan-500 to-blue-600"
    ];
    return colors[id % colors.length];
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 hero-gradient relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation & Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-900 mb-3 text-sm font-semibold transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Discovery</span>
            </Link>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none flex items-center gap-2">
              <BarChart2 className="h-8 w-8 text-brand-600" />
              <span>College Comparison</span>
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-2 font-medium">
              Analyze fees, ranking, placement details, and courses side-by-side.
            </p>
          </div>

          {selectedIds.length > 0 && (
            <button
              onClick={clearCompare}
              className="self-start md:self-auto px-4 py-2 border border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600 rounded-xl text-xs font-bold bg-white transition shadow-sm"
            >
              Clear Comparison ({selectedIds.length})
            </button>
          )}
        </div>

        {/* Dynamic Search & Add Bar */}
        {selectedIds.length < 3 && (
          <div className="max-w-xl mb-10 relative">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Add college to compare ({selectedIds.length}/3)
            </label>
            <div className="relative flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-brand-500/20 focus-within:border-brand-500 transition-all">
              <Search className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowDropdown(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search college to add (e.g. BITS, IIT)..."
                className="w-full text-sm text-slate-800 focus:outline-none placeholder-slate-400 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-0.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Recommendations Dropdown */}
            {showDropdown && searchQuery.trim().length >= 2 && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100 max-h-60 overflow-y-auto animate-scale-in">
                {searchResults.length === 0 ? (
                  <div className="p-4 text-xs text-slate-500 font-medium text-center">
                    No matching colleges found to compare.
                  </div>
                ) : (
                  searchResults.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => handleAddCollege(col)}
                      className="w-full text-left p-3.5 hover:bg-brand-50 flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-800 transition"
                    >
                      <div>
                        <p className="font-bold text-slate-900 leading-snug">{col.name}</p>
                        <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                          {col.location}, {col.state}
                        </p>
                      </div>
                      <PlusCircle className="h-5 w-5 text-brand-600 flex-shrink-0 ml-4 hover:scale-105 transition" />
                    </button>
                  ))
                )}
              </div>
            )}

            {/* Click outside dropdown container helper */}
            {showDropdown && (
              <div
                className="fixed inset-0 z-40 bg-transparent"
                onClick={() => setShowDropdown(false)}
              ></div>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm space-y-4 animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-1/3 mx-auto"></div>
            <div className="h-40 bg-slate-200 rounded-xl w-full"></div>
          </div>
        ) : colleges.length === 0 ? (
          
          /* Empty Comparison State */
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm space-y-6 max-w-2xl mx-auto py-16">
            <div className="inline-flex p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
              <BarChart2 className="h-10 w-10 animate-bounce" />
            </div>
            <h3 className="font-display font-extrabold text-slate-800 text-2xl">No colleges selected</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
              Select 2 or 3 colleges to view side-by-side comparison tables. You can add colleges directly from the explore page, or by using the search bar above.
            </p>
            <div className="flex justify-center pt-2">
              <Link
                href="/"
                className="inline-flex items-center space-x-1 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition"
              >
                <span>Browse Colleges</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : colleges.length === 1 ? (
          
          /* Under-limit State (Only 1 college selected) */
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6 max-w-xl mx-auto text-center py-12">
            <div className="inline-flex p-3.5 bg-amber-50 text-amber-500 rounded-2xl">
              <Sparkles className="h-8 w-8 animate-pulse" />
            </div>
            <h3 className="font-display font-bold text-slate-800 text-lg">Compare needs at least 2 colleges</h3>
            <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto">
              You currently have only <strong>{colleges[0].name}</strong> selected. Please add at least one more college to perform the comparison.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                onClick={() => {
                  setSearchQuery("");
                  triggerToast("Type a search term above to add a second college.");
                }}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition border border-slate-200"
              >
                Search above
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center space-x-1 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
              >
                <span>Back to Listing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          
          /* Detailed Side-by-Side Comparison Table */
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden animate-scale-in">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full border-collapse table-fixed min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {/* First column: empty header for row descriptions */}
                    <th className="w-1/4 p-6 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Compare Metrics
                    </th>
                    {colleges.map((col) => (
                      <th
                        key={col.id}
                        className="w-1/4 p-6 border-l border-slate-200 text-left relative group align-top"
                      >
                        {/* Remove from compare button */}
                        <button
                          onClick={() => removeFromCompare(col.id)}
                          className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-rose-600 hover:bg-slate-200/50 transition duration-150"
                          title={`Remove ${col.name}`}
                        >
                          <X className="h-4 w-4" />
                        </button>

                        <div className="space-y-3 pt-2">
                          <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${getAvatarStyles(col.id)} flex items-center justify-center text-white font-display font-black text-xs shadow-sm`}>
                            {col.name
                              .split(" ")
                              .filter((w) => w.length > 2 && !w.includes("("))
                              .slice(0, 3)
                              .map((w) => w[0].toUpperCase())
                              .join("")}
                          </div>
                          
                          <h3 className="font-display font-extrabold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 pr-4">
                            {col.name}
                          </h3>
                          
                          <div className="flex items-center text-slate-500 text-xs font-medium">
                            <MapPin className="h-3.5 w-3.5 mr-1 text-slate-400 flex-shrink-0" />
                            <span className="truncate">{col.location}, {col.state}</span>
                          </div>

                          <Link
                            href={`/colleges/${col.id}`}
                            className="inline-flex items-center text-xs font-bold text-brand-600 hover:text-brand-700 transition"
                          >
                            <span>Full Details</span>
                            <ArrowRight className="h-3 w-3 ml-0.5" />
                          </Link>
                        </div>
                      </th>
                    ))}
                    {/* Fill remaining columns to complete grid if < 3 colleges are selected */}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, idx) => (
                        <th
                          key={idx}
                          className="w-1/4 p-6 border-l border-slate-200 align-middle text-center bg-slate-50/20"
                        >
                          <div className="space-y-2.5 py-4">
                            <div className="mx-auto h-10 w-10 rounded-full border border-dashed border-slate-300 flex items-center justify-center text-slate-400 bg-white">
                              +
                            </div>
                            <span className="text-xs font-semibold text-slate-400 block">
                              Add college to compare
                            </span>
                          </div>
                        </th>
                      ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-700">
                  
                  {/* Rating Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Student Rating
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200">
                        <RatingStars rating={col.rating} />
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* Fees Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Annual Tuition Fees
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200">
                        <span className="font-extrabold text-slate-900">
                          {formatFees(col.fees)}
                        </span>
                        <span className="text-slate-400 text-[10px] block mt-0.5">INR per year</span>
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* Avg Placements Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Average Placement Package
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200 font-extrabold text-slate-800">
                        <span className="flex items-center text-slate-800">
                          <Briefcase className="h-4 w-4 mr-1 text-slate-400" />
                          {formatLPA(col.placements.avgPackage)}
                        </span>
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* Highest Package Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Highest Placement Package
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200 font-extrabold text-brand-600">
                        <span className="flex items-center">
                          <Award className="h-4 w-4 mr-1 text-brand-400" />
                          {formatLPA(col.placements.highestPackage)}
                        </span>
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* ROI Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      ROI Factor (Value Ratio)
                    </td>
                    {colleges.map((col) => {
                      const roi = (col.placements.avgPackage / col.fees).toFixed(1);
                      return (
                        <td key={col.id} className="p-5 border-l border-slate-200">
                          <div className="flex items-center space-x-1.5">
                            <span className="font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-xs">
                              {roi}x
                            </span>
                            <span className="text-[10px] text-slate-500 font-medium">Avg Package / Fees</span>
                          </div>
                        </td>
                      );
                    })}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* Recruiters Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Top Recruiters
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200">
                        <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto no-scrollbar">
                          {col.placements.topRecruiters.map((rec, index) => (
                            <span
                              key={index}
                              className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md"
                            >
                              {rec}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* Programs / Courses Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Courses & Programs
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200 align-top">
                        <div className="flex flex-wrap gap-1 max-h-36 overflow-y-auto no-scrollbar">
                          {col.courses.map((course, index) => (
                            <span
                              key={index}
                              className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-md"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                  {/* Overview Row */}
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-5 font-bold text-slate-800 bg-slate-50/30">
                      Overview / Brief Summary
                    </td>
                    {colleges.map((col) => (
                      <td key={col.id} className="p-5 border-l border-slate-200 align-top text-xs text-slate-500 leading-relaxed max-w-[200px] line-clamp-6">
                        {col.overview}
                      </td>
                    ))}
                    {colleges.length < 3 &&
                      Array.from({ length: 3 - colleges.length }).map((_, i) => (
                        <td key={i} className="p-5 border-l border-slate-200 bg-slate-50/10"></td>
                      ))}
                  </tr>

                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Global simple toast */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white font-medium px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 text-xs md:text-sm animate-fade-in border border-slate-800">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
