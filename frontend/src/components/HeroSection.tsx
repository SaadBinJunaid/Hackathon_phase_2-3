/**
 * Hero Section Component
 * Feature: 004-ui-refinement
 * User Story: US1 - Landing Page Experience
 */

'use client';

import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Master Your Productivity
          <br />
          <span className="gradient-text">with TodoApp</span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 text-slate-300 max-w-3xl mx-auto">
          Organize your tasks, stay focused, and achieve more every day with our modern task management solution.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/signup"
            className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl font-semibold text-white shadow-lg shadow-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/60 transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Get Started Free</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          </Link>
          <Link
            href="/login"
            className="px-8 py-4 glass rounded-xl font-semibold text-slate-100 hover:bg-slate-800/60 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Sign In
          </Link>
        </div>
      </div>
    </section>
  );
}
