'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
  </div>

  {/* Main footer content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
    {/* Top section with logo and CTA */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
      {/* Brand column */}
      <div className="lg:col-span-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-lg flex items-center justify-center shadow-glow-primary">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="absolute -inset-1 bg-gradient-to-br from-primary-400 to-accent-500 rounded-lg blur opacity-30 animate-pulse"></div>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            FlowSync
          </span>
        </div>
        <p className="text-slate-300 mb-6 leading-relaxed">
          Streamline your workflow with intelligent automation and seamless synchronization. Built for modern teams who demand excellence.
        </p>
        <div className="flex gap-3">
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow-primary group"
            aria-label="Twitter"
          >
            <svg className="w-5 h-5 text-slate-400 group-hover:text-primary-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow-primary group"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5 text-slate-400 group-hover:text-primary-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow-primary group"
            aria-label="GitHub"
          >
            <svg className="w-5 h-5 text-slate-400 group-hover:text-primary-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
            </svg>
          </a>
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-glow-primary group"
            aria-label="YouTube"
          >
            <svg className="w-5 h-5 text-slate-400 group-hover:text-primary-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Navigation columns */}
      <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Product */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-primary-400 to-accent-500 rounded-full"></span>
            Product
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Features
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Integrations
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Updates
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Roadmap
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-primary-400 to-accent-500 rounded-full"></span>
            Company
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Careers
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Blog
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Press Kit
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Partners
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-primary-400 to-accent-500 rounded-full"></span>
            Resources
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Documentation
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                API Reference
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Help Center
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Community
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Tutorials
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-primary-400 to-accent-500 rounded-full"></span>
            Legal
          </h3>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Security
              </Link>
            </li>
            <li>
              <Link href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2 group">
                <span className="w-0 group-hover:w-1.5 h-1.5 bg-primary-400 rounded-full transition-all duration-200"></span>
                Compliance
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* Newsletter section */}
    <div className="border-t border-slate-700/50 pt-12 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Stay in the loop</h3>
          <p className="text-slate-400 text-sm">Get the latest updates, tips, and exclusive offers delivered to your inbox.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
            aria-label="Email address"
          />
          <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:shadow-glow-primary transition-all duration-300 hover:scale-105 whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-slate-700/50 pt-8 mt-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-slate-400 text-sm">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd"/>
          </svg>
          <span>© 2024 FlowSync. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="text-slate-500">Made with</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-slate-400">System Status: Operational</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}