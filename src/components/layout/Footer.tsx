import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="p-1.5 bg-brand-600 rounded-lg text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                CollegeFind
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm">
              Discover and compare top-tier engineering colleges in India. Make informed higher education decisions with placement data, real reviews, and side-by-side analysis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors duration-200">
                  Explore Colleges
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white transition-colors duration-200">
                  Compare Colleges
                </Link>
              </li>
              <li>
                <a href="#top" className="hover:text-white transition-colors duration-200">
                  Back to Top
                </a>
              </li>
            </ul>
          </div>

          {/* Demo Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Developer Notice</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              This application has a dual-mode database structure. It connects to a PostgreSQL database via Prisma if configured, or gracefully switches to rich client-side mock data for zero-config offline execution.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} CollegeFind. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
