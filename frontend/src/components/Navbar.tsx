/**
 * Navbar Component - Responsive with mobile menu
 * Feature: 004-ui-refinement
 * User Story: US3 - Responsive Navigation
 */

'use client';

import { useAuth } from '@/hooks/useAuth';
import { isAuthenticated } from '@/lib/auth';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import MobileMenu from '@/components/MobileMenu';

export default function Navbar() {
  const { logout } = useAuth();
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check authentication status on mount
    setIsAuth(isAuthenticated());
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <nav className="glass-strong sticky top-0 z-50 border-b border-slate-700/50" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold gradient-text">
                Todo App
              </Link>
            </div>
            <div className="flex items-center">
              <div className="h-10 w-24 bg-slate-700/50 rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="glass-strong sticky top-0 z-50 border-b border-slate-700/50" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold gradient-text hover:scale-105 transition-transform">
              Todo App
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuth ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-slate-300 hover:text-indigo-400 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-slate-800/50"
                  aria-label="Go to dashboard"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-lg text-sm font-semibold min-h-[44px] transition-all shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40"
                  aria-label="Logout from account"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-slate-300 hover:text-indigo-400 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-slate-800/50"
                  aria-label="Login to account"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-4 py-2 rounded-lg text-sm font-semibold min-h-[44px] transition-all shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40"
                  aria-label="Create new account"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 min-h-[44px] min-w-[44px] transition-colors"
              aria-label="Open mobile menu"
            >
              <span className="sr-only">Open main menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Component */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        isAuthenticated={isAuth}
        onLogout={logout}
      />
    </nav>
  );
}
