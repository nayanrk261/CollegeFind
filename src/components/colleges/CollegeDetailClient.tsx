"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  IndianRupee,
  Star,
  ArrowLeft,
  BarChart2,
  BookOpen,
  Briefcase,
  Award,
  Calendar,
  Clock,
  CheckCircle,
  PlusCircle,
  MessageSquare,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Percent,
  X
} from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import RatingStars from "@/components/ui/RatingStars";

export interface Review {
  author: string;
  rating: number;
  comment: string;
}

export interface College {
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
  reviews: Review[];
}

interface CollegeDetailClientProps {
  college: College;
}

type TabType = "overview" | "courses" | "placements" | "reviews";

export default function CollegeDetailClient({ college }: CollegeDetailClientProps) {
  const { isCompared, addToCompare, removeFromCompare } = useCompare();
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [reviewsList, setReviewsList] = useState<Review[]>(college.reviews || []);
  const isCollegeCompared = isCompared(college.id);

  // Review Form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCompareToggle = () => {
    if (isCollegeCompared) {
      removeFromCompare(college.id);
      triggerToast(`Removed ${college.name} from comparison.`);
    } else {
      const added = addToCompare(college.id);
      if (added) {
        triggerToast(`Added ${college.name} to comparison.`);
      } else {
        triggerToast("Comparison limit reached (max 3 colleges).");
      }
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) {
      triggerToast("Please fill in all review fields.");
      return;
    }

    const newReview: Review = {
      author: `${formName} (B.Tech student, Batch of ${new Date().getFullYear() + 2})`,
      rating: formRating,
      comment: formComment
    };

    setReviewsList((prev) => [newReview, ...prev]);
    setShowReviewForm(false);
    setFormName("");
    setFormRating(5);
    setFormComment("");
    triggerToast("Thank you! Your review has been added.");
  };

  const formatLPA = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(amount / 100000).toFixed(1)} LPA`;
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  // ROI Factor = Average Placement package / fees
  const roi = (college.placements.avgPackage / college.fees).toFixed(1);

  return (
    <div className="relative min-h-screen bg-slate-50/50 pb-20">
      
      {/* College Header Hero Banner */}
      <section className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white py-16 md:py-20 overflow-hidden">
        {/* Background Overlay Graphics */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb Back Button */}
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-slate-300 hover:text-white mb-6 text-sm font-semibold transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Discovery</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Title / Location / Rating */}
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-brand-500/35 border border-brand-400/30 text-brand-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Engineering
                </span>
                <span className="bg-emerald-500/35 border border-emerald-400/30 text-emerald-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center">
                  <CheckCircle className="h-3.5 w-3.5 mr-1" />
                  AICTE Approved
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight text-white tracking-tight">
                {college.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300 font-medium">
                <div className="flex items-center">
                  <MapPin className="h-4.5 w-4.5 mr-1.5 text-slate-400" />
                  <span>{college.location}, {college.state}</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4.5 w-4.5 mr-1.5 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white mr-1">{college.rating.toFixed(1)}</span>
                  <span className="text-slate-400">({reviewsList.length} reviews)</span>
                </div>
              </div>
            </div>

            {/* Compare Toggle Action */}
            <div className="flex-shrink-0">
              <button
                onClick={handleCompareToggle}
                className={`w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide transition shadow-lg ${
                  isCollegeCompared
                    ? "bg-accent-500 text-white hover:bg-accent-600 border border-accent-500"
                    : "bg-white text-slate-900 hover:bg-slate-50 border border-white"
                }`}
              >
                <BarChart2 className="h-4.5 w-4.5" />
                <span>{isCollegeCompared ? "Added to Compare" : "Add to Compare"}</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Sticky Tabs Navigation */}
      <div className="sticky top-16 z-30 w-full bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto no-scrollbar py-4" aria-label="Tabs">
            {[
              { id: "overview", label: "Overview", icon: BookOpen },
              { id: "courses", label: "Courses Offered", icon: Clock },
              { id: "placements", label: "Placements", icon: Briefcase },
              { id: "reviews", label: `Reviews (${reviewsList.length})`, icon: MessageSquare }
            ].map((tab) => {
              const Icon = tab.icon;
              const isTabActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center space-x-2 font-display text-sm font-bold whitespace-nowrap pb-1 border-b-2 transition-all ${
                    isTabActive
                      ? "border-brand-600 text-brand-600"
                      : "border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Tab details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tab Panel: Overview */}
            {activeTab === "overview" && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-8 animate-fade-in">
                <div className="space-y-4">
                  <h2 className="font-display font-extrabold text-slate-900 text-2xl">
                    About the Institution
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base">
                    {college.overview}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-4">
                    Key Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: "Vibrant Student Campus", desc: "Equipped with state-of-the-art labs, sports zones, libraries, and Wi-Fi." },
                      { title: "Top-Tier Placement Hub", desc: `Record placements reaching up to ${formatLPA(college.placements.highestPackage)} highest package.` },
                      { title: "High ROI Ratio", desc: `Average package stands at ${roi}x the annual tuition fees.` },
                      { title: "Industry Connections", desc: `Key recruiters including ${college.placements.topRecruiters.slice(0, 3).join(", ")}, and more.` }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                          <p className="text-xs text-slate-500 mt-0.5 leading-normal">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="font-display font-bold text-slate-900 text-lg mb-4">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    {[
                      { q: "What is the fee structure for general B.Tech programs?", a: `The annual tuition fees are approximately ${formatCurrency(college.fees)} per academic year, excluding hostel and mess charges.` },
                      { q: "Which engineering programs are most popular?", a: "Computer Science & Engineering and Electronics & Communication are highly requested, matching high recruitment demands in global IT companies." },
                      { q: "Are there student placement assistance cells?", a: "Yes, the Training & Placement Cell handles career counselling, mock interviews, internship opportunities (such as Practice School), and recruiters coordination." }
                    ].map((faq, idx) => (
                      <div key={idx} className="p-4 bg-slate-50/50 rounded-xl border border-slate-200/50">
                        <h4 className="font-bold text-slate-800 text-sm">{faq.q}</h4>
                        <p className="text-slate-600 text-xs mt-1.5 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab Panel: Courses */}
            {activeTab === "courses" && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="font-display font-extrabold text-slate-900 text-2xl">
                      Courses & Programs Offered
                    </h2>
                    <p className="text-xs text-slate-500 font-semibold mt-0.5">
                      4-Year Undergraduate B.Tech Programs
                    </p>
                  </div>
                  <span className="inline-flex mt-2 sm:mt-0 items-center justify-center px-3 py-1 bg-brand-50 border border-brand-100 rounded-md text-xs font-bold text-brand-700">
                    {college.courses.length} Programs
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {college.courses.map((course, idx) => (
                    <div
                      key={idx}
                      className="border border-slate-200/80 rounded-2xl p-4 hover:border-brand-300 hover:shadow-md transition duration-200 space-y-3 flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs mb-2">
                          {idx + 1}
                        </div>
                        <h3 className="font-bold text-slate-800 text-base">{course}</h3>
                      </div>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500 font-semibold">
                        <div className="flex items-center">
                          <Clock className="h-3.5 w-3.5 mr-1" />
                          <span>4 Years</span>
                        </div>
                        <span>Full Time</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Panel: Placements */}
            {activeTab === "placements" && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-8 animate-fade-in">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="font-display font-extrabold text-slate-900 text-2xl">
                    Placement Statistics
                  </h2>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Consolidated report of the latest recruitment cycle
                  </p>
                </div>

                {/* Packages Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-indigo-500 to-brand-600 text-white rounded-2xl p-5 shadow-md space-y-1 relative overflow-hidden">
                    <TrendingUp className="absolute right-3 top-3 h-16 w-16 opacity-10" />
                    <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-100">Average Salary Package</span>
                    <h3 className="text-2xl font-black">{formatLPA(college.placements.avgPackage)}</h3>
                    <p className="text-xs text-indigo-100 pt-2 font-medium">Per annum (INR)</p>
                  </div>

                  <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md space-y-1 relative overflow-hidden">
                    <Award className="absolute right-3 top-3 h-16 w-16 opacity-10" />
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Highest Salary Package</span>
                    <h3 className="text-2xl font-black text-brand-400">{formatLPA(college.placements.highestPackage)}</h3>
                    <p className="text-xs text-slate-400 pt-2 font-medium">Per annum (INR)</p>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-5 shadow-sm space-y-1 relative overflow-hidden">
                    <Percent className="absolute right-3 top-3 h-16 w-16 opacity-10" />
                    <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600">ROI Value Ratio</span>
                    <h3 className="text-2xl font-black">{roi}x</h3>
                    <p className="text-xs text-emerald-600 pt-2 font-medium">Avg salary to annual fees ratio</p>
                  </div>
                </div>

                {/* Recruiters section */}
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-slate-900 text-lg">
                    Top Hiring Recruiters
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {college.placements.topRecruiters.map((recruiter, idx) => (
                      <div
                        key={idx}
                        className="border border-slate-100 hover:border-slate-300 bg-slate-50/50 rounded-xl p-3.5 flex items-center justify-center font-bold text-slate-700 text-sm tracking-wide shadow-sm transition hover:-translate-y-0.5 duration-200"
                      >
                        {recruiter}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Placement Calculator */}
                <div className="p-5 bg-gradient-to-tr from-brand-50 to-indigo-50/30 rounded-2xl border border-brand-100/50 space-y-4">
                  <div className="flex items-center space-x-2 text-brand-800">
                    <Sparkles className="h-5 w-5" />
                    <h4 className="font-display font-extrabold text-sm uppercase tracking-wide">Return on Investment (ROI) Calculator</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-normal">
                    This institution demands an annual investment of <strong>{formatCurrency(college.fees)}</strong>. With a record average placement package of <strong>{formatLPA(college.placements.avgPackage)}</strong>, students can expect to recover their total 4-year tuition fee investment within approximately <strong>{((college.fees * 4) / college.placements.avgPackage).toFixed(1)} years</strong> of starting their careers.
                  </p>
                </div>
              </div>
            )}

            {/* Tab Panel: Reviews */}
            {activeTab === "reviews" && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-8 animate-fade-in">
                
                {/* Reviews Summary Dashboard */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 bg-amber-50 rounded-2xl flex flex-col items-center justify-center border border-amber-200 text-amber-600 flex-shrink-0">
                      <span className="text-2xl font-black leading-none">{college.rating.toFixed(1)}</span>
                      <span className="text-[10px] font-bold">out of 5</span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-800 text-lg">Student Sentiment</h3>
                      <RatingStars rating={college.rating} showText={false} />
                    </div>
                  </div>

                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
                  >
                    <PlusCircle className="h-4 w-4" />
                    <span>Write a Review</span>
                  </button>
                </div>

                {/* Review Form Modal popup */}
                {showReviewForm && (
                  <form
                    onSubmit={handleReviewSubmit}
                    className="p-5 border border-slate-200 rounded-2xl bg-slate-50 space-y-4 animate-in slide-in-from-top-3"
                  >
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                      <h4 className="font-bold text-slate-800 text-sm uppercase">Share Your Experience</h4>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="text-slate-400 hover:text-slate-600 p-0.5"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-600">Your Full Name</label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Aditi Roy"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-brand-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-600">Rating (1 to 5 Stars)</label>
                        <select
                          value={formRating}
                          onChange={(e) => setFormRating(parseInt(e.target.value, 10))}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-brand-500"
                        >
                          <option value="5">5 Stars - Excellent</option>
                          <option value="4">4 Stars - Very Good</option>
                          <option value="3">3 Stars - Average</option>
                          <option value="2">2 Stars - Poor</option>
                          <option value="1">1 Star - Horrible</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-600">Your Review Comment</label>
                      <textarea
                        required
                        rows={3}
                        value={formComment}
                        onChange={(e) => setFormComment(e.target.value)}
                        placeholder="Share your thoughts about academics, campus, hosteling, and placements..."
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-brand-500"
                      />
                    </div>

                    <div className="flex justify-end space-x-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-slate-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold hover:bg-brand-700 transition"
                      >
                        Post Review
                      </button>
                    </div>
                  </form>
                )}

                {/* Reviews List */}
                <div className="space-y-5">
                  {reviewsList.length === 0 ? (
                    <p className="text-slate-400 text-sm text-center py-6">No reviews available yet. Be the first to add!</p>
                  ) : (
                    reviewsList.map((review, idx) => (
                      <div
                        key={idx}
                        className="border border-slate-100 hover:border-slate-200 rounded-2xl p-5 bg-slate-50/30 space-y-3 transition duration-150 animate-scale-in"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm sm:text-base leading-snug">{review.author}</h4>
                            <span className="text-[10px] text-slate-400 font-semibold flex items-center mt-1">
                              <Calendar className="h-3 w-3 mr-1" /> Verified Review
                            </span>
                          </div>
                          <RatingStars rating={review.rating} showText={false} />
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                          &ldquo;{review.comment}&rdquo;
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Sidebar Quick Stats */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Quick Stats Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="font-display font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-3">
                Quick Facts
              </h3>

              <div className="space-y-4">
                
                {/* Tuition Fees */}
                <div className="flex items-start space-x-3.5">
                  <div className="p-2 bg-brand-50 text-brand-600 rounded-xl">
                    <IndianRupee className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Annual Tuition Fees</span>
                    <h4 className="text-base font-extrabold text-slate-800 mt-0.5">
                      {formatCurrency(college.fees)}
                    </h4>
                  </div>
                </div>

                {/* Placement Stats */}
                <div className="flex items-start space-x-3.5 border-t border-slate-100 pt-4">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Average placement package</span>
                    <h4 className="text-base font-extrabold text-slate-800 mt-0.5">
                      {formatLPA(college.placements.avgPackage)}
                    </h4>
                  </div>
                </div>

                {/* Total Ratings */}
                <div className="flex items-start space-x-3.5 border-t border-slate-100 pt-4">
                  <div className="p-2 bg-amber-50 text-amber-500 rounded-xl">
                    <Star className="h-5 w-5 fill-amber-500" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Overall Student Rating</span>
                    <h4 className="text-base font-extrabold text-slate-800 mt-0.5">
                      {college.rating.toFixed(1)} / 5.0
                    </h4>
                  </div>
                </div>

              </div>
            </div>

            {/* Comparison Promo widget */}
            <div className="bg-gradient-to-br from-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
              <h3 className="font-display font-extrabold text-white text-base flex items-center">
                <Sparkles className="h-4.5 w-4.5 mr-2 text-brand-400" />
                <span>Side-by-Side Analysis</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Compare fees, placement packages, student sentiments, and programs side-by-side with other colleges to make the best choice.
              </p>
              <button
                onClick={handleCompareToggle}
                className="w-full py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition shadow-sm flex items-center justify-center space-x-1.5"
              >
                <span>{isCollegeCompared ? "Remove Selection" : "Add to Comparison"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Local simple toast */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white font-medium px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 text-xs md:text-sm animate-fade-in border border-slate-800">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
