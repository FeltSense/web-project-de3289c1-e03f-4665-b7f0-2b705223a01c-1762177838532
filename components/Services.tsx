export default function Services() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
  {/* Animated background elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-float-delayed"></div>
  </div>

  <div className="container-custom relative z-10">
    {/* Section Header */}
    <div className="text-center max-w-3xl mx-auto mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-full mb-6 backdrop-blur-sm border border-blue-200/20">
        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full animate-pulse"></div>
        <span className="text-sm font-semibold text-blue-700">Powerful Features</span>
      </div>
      
      <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent leading-tight">
        Everything You Need to
        <span className="block mt-2 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
          Work Smarter
        </span>
      </h2>
      
      <p className="text-xl text-slate-600 leading-relaxed">
        Powerful tools designed to streamline your workflow and boost productivity. 
        Experience the perfect sync between teams, data, and results.
      </p>
    </div>

    {/* Services Grid */}
    <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
      
      {/* Service 1: Real-time Collaboration */}
      <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50">
        <div className="relative h-72 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/flowsync-collab-realtime/800/600" 
            alt="Team collaborating in real-time on digital workspace"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          {/* Floating icon */}
          <div className="absolute top-6 right-6 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
        
        <div className="p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
            Real-Time Collaboration
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            Work together seamlessly with your team, no matter where they are. Live editing, instant updates, and synchronized workflows keep everyone on the same page.
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">Live Editing</span>
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-medium rounded-full">Instant Sync</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">Team Chat</span>
          </div>
          
          <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 gap-2 transition-all duration-300">
            <span>Explore feature</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Service 2: Advanced Analytics */}
      <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50">
        <div className="relative h-72 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/flowsync-analytics-data/800/600" 
            alt="Advanced analytics dashboard with data visualizations and charts"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          <div className="absolute top-6 right-6 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
        
        <div className="p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition-colors duration-300">
            Advanced Analytics & Reporting
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            Transform data into actionable insights with powerful analytics. Beautiful dashboards, custom reports, and predictive intelligence to drive better decisions.
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-medium rounded-full">Custom Dashboards</span>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">AI Insights</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">Export Reports</span>
          </div>
          
          <div className="flex items-center text-teal-600 font-semibold group-hover:gap-3 gap-2 transition-all duration-300">
            <span>Explore feature</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Service 3: Seamless Integrations */}
      <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50">
        <div className="relative h-72 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/flowsync-integrations-apps/800/600" 
            alt="Connected apps and seamless integrations ecosystem"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          <div className="absolute top-6 right-6 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
          </div>
        </div>
        
        <div className="p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
            Seamless Integrations
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            Connect with 100+ apps you already use. From Slack to Salesforce, create a unified workflow that eliminates context switching and maximizes efficiency.
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">100+ Apps</span>
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-medium rounded-full">API Access</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">Webhooks</span>
          </div>
          
          <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 gap-2 transition-all duration-300">
            <span>Explore feature</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Service 4: Enterprise Security */}
      <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50">
        <div className="relative h-72 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/flowsync-security-enterprise/800/600" 
            alt="Enterprise-grade security and data protection systems"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          <div className="absolute top-6 right-6 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
        
        <div className="p-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition-colors duration-300">
            Enterprise-Grade Security
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            Your data is protected by bank-level encryption and compliance standards. SOC 2, GDPR compliant with advanced access controls and audit logs.
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-medium rounded-full">SOC 2 Certified</span>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">GDPR Ready</span>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">256-bit SSL</span>
          </div>
          
          <div className="flex items-center text-teal-600 font-semibold group-hover:gap-3 gap-2 transition-all duration-300">
            <span>Explore feature</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="text-center mt-20">
      <div className="inline-flex flex-col sm:flex-row gap-4 items-center">
        <button className="btn-primary group px-8 py-4 text-lg">
          Start Free Trial
          <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
        <button className="btn-secondary px-8 py-4 text-lg">
          Schedule Demo
        </button>
      </div>
      <p className="text-slate-500 mt-6 text-sm">No credit card required • 14-day free trial • Cancel anytime</p>
    </div>
  </div>

  <style jsx>{`
    @keyframes float {
      0%, 100% { transform: translateY(0px) translateX(0px); }
      50% { transform: translateY(-20px) translateX(10px); }
    }
    
    @keyframes float-delayed {
      0%, 100% { transform: translateY(0px) translateX(0px); }
      50% { transform: translateY(-30px) translateX(-15px); }
    }
    
    .animate-float {
      animation: float 8s ease-in-out infinite;
    }
    
    .animate-float-delayed {
      animation: float-delayed 10s ease-in-out infinite;
    }
  `}</style>
</section>
  );
}