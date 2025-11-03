'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="flex items-center justify-between h-20">
      {/* Logo & Brand */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 via-accent-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-xl group-hover:shadow-primary-500/40 transition-all duration-300 group-hover:scale-105">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="absolute -inset-1 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-primary-700 to-slate-800 bg-clip-text text-transparent">
          FlowSync
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-1">
        <Link 
          href="/" 
          className="px-4 py-2 text-slate-700 hover:text-primary-600 font-medium rounded-lg hover:bg-primary-50/50 transition-all duration-200 relative group"
        >
          Home
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-accent-500 group-hover:w-3/4 transition-all duration-300"></span>
        </Link>
        
        <a 
          href="#features" 
          className="px-4 py-2 text-slate-700 hover:text-primary-600 font-medium rounded-lg hover:bg-primary-50/50 transition-all duration-200 relative group"
        >
          Features
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-accent-500 group-hover:w-3/4 transition-all duration-300"></span>
        </a>
        
        <a 
          href="#solutions" 
          className="px-4 py-2 text-slate-700 hover:text-primary-600 font-medium rounded-lg hover:bg-primary-50/50 transition-all duration-200 relative group"
        >
          Solutions
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-accent-500 group-hover:w-3/4 transition-all duration-300"></span>
        </a>
        
        <Link 
          href="/pricing" 
          className="px-4 py-2 text-slate-700 hover:text-primary-600 font-medium rounded-lg hover:bg-primary-50/50 transition-all duration-200 relative group"
        >
          Pricing
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-accent-500 group-hover:w-3/4 transition-all duration-300"></span>
        </Link>
        
        <a 
          href="#about" 
          className="px-4 py-2 text-slate-700 hover:text-primary-600 font-medium rounded-lg hover:bg-primary-50/50 transition-all duration-200 relative group"
        >
          About
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-accent-500 group-hover:w-3/4 transition-all duration-300"></span>
        </a>
      </div>

      {/* CTA Buttons */}
      <div className="hidden lg:flex items-center gap-3">
        <a 
          href="#contact" 
          className="px-5 py-2.5 text-slate-700 hover:text-primary-600 font-medium rounded-lg hover:bg-slate-100/80 transition-all duration-200"
        >
          Contact
        </a>
        <a 
          href="#demo" 
          className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold rounded-lg shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 hover:scale-105 relative overflow-hidden group"
        >
          <span className="relative z-10">Get Started</span>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-500 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => {}}
        className="lg:hidden p-2 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg transition-all duration-200"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  <div className="lg:hidden border-t border-slate-200/60 bg-white/95 backdrop-blur-xl">
    <div className="px-6 py-4 space-y-1">
      <Link 
        href="/" 
        className="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg font-medium transition-all duration-200"
      >
        Home
      </Link>
      <a 
        href="#features" 
        className="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg font-medium transition-all duration-200"
      >
        Features
      </a>
      <a 
        href="#solutions" 
        className="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg font-medium transition-all duration-200"
      >
        Solutions
      </a>
      <Link 
        href="/pricing" 
        className="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg font-medium transition-all duration-200"
      >
        Pricing
      </Link>
      <a 
        href="#about" 
        className="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg font-medium transition-all duration-200"
      >
        About
      </a>
      <a 
        href="#contact" 
        className="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-primary-50/50 rounded-lg font-medium transition-all duration-200"
      >
        Contact
      </a>
      <a 
        href="#demo" 
        className="block px-4 py-3 mt-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-center font-semibold rounded-lg shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300"
      >
        Get Started
      </a>
    </div>
  </div>
</nav>
  );
}