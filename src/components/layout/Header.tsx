"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, BarChart2, Menu, X } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const { selectedIds } = useCompare();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-tr from-brand-600 to-accent-500 rounded-xl shadow-md text-white group-hover:scale-105 transition-transform duration-300">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight gradient-text">
              CollegeFind
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`font-medium transition-colors duration-200 ${
                isActive("/")
                  ? "text-brand-600"
                  : "text-slate-600 hover:text-brand-500"
              }`}
            >
              Explore Colleges
            </Link>
            <Link
              href="/compare"
              className={`flex items-center space-x-1.5 font-medium transition-colors duration-200 ${
                isActive("/compare")
                  ? "text-brand-600"
                  : "text-slate-600 hover:text-brand-500"
              }`}
            >
              <BarChart2 className="h-4 w-4" />
              <span>Compare</span>
              {selectedIds.length > 0 && (
                <span className="flex items-center justify-center h-5 w-5 text-[11px] font-bold text-white bg-accent-500 rounded-full animate-pulse">
                  {selectedIds.length}
                </span>
              )}
            </Link>
          </nav>

          {/* Right Action Button (Compare Tray indicator) */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/compare"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-slate-900 rounded-lg group bg-gradient-to-br from-brand-600 to-accent-500 group-hover:from-brand-600 group-hover:to-accent-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 transition-all duration-300"
            >
              <span className="relative px-5 py-2 transition-all duration-700 ease-out bg-white text-slate-800 group-hover:bg-opacity-0 group-hover:text-white rounded-md font-semibold">
                Compare Colleges ({selectedIds.length}/3)
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-brand-600 p-2 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-md px-4 pt-2 pb-4 space-y-1 shadow-lg animate-in slide-in-from-top-4 duration-200">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg font-medium transition-colors ${
              isActive("/")
                ? "bg-brand-50 text-brand-600 font-semibold"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            Explore Colleges
          </Link>
          <Link
            href="/compare"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-lg font-medium transition-colors ${
              isActive("/compare")
                ? "bg-brand-50 text-brand-600 font-semibold"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center space-x-2">
              <BarChart2 className="h-4 w-4" />
              <span>Compare</span>
            </span>
            {selectedIds.length > 0 && (
              <span className="h-5 w-5 flex items-center justify-center text-[11px] font-bold text-white bg-accent-500 rounded-full">
                {selectedIds.length}
              </span>
            )}
          </Link>
          <div className="pt-4 px-3">
            <Link
              href="/compare"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center block px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-accent-500 rounded-lg hover:from-brand-700 hover:to-accent-600 transition-all duration-300 shadow-md"
            >
              Compare Colleges ({selectedIds.length}/3)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
