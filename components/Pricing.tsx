export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-20 px-4">
  <div className="max-w-6xl mx-auto">
    {/* Header Section */}
    <div className="text-center mb-16 animate-fade-in">
      <div className="inline-block mb-4">
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
          Simple, Transparent Pricing
        </span>
      </div>
      <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
        Everything You Need to
        <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Transform Your Workflow
        </span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
        One simple payment. Lifetime access. No subscriptions, no hidden fees.
      </p>
    </div>

    {/* Pricing Card */}
    <div className="max-w-lg mx-auto">
      <div className="relative group">
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-25 group-hover:opacity-40 transition-opacity duration-500"></div>
        
        {/* Main Card */}
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Popular Badge */}
          <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-bl-2xl font-semibold text-sm shadow-lg">
            Most Popular
          </div>

          <div className="p-8 md:p-10">
            {/* Plan Name */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">FlowSync Pro</h2>
              <p className="text-gray-600">Complete platform access</p>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-6xl font-bold text-gray-900">$29</span>
                <span className="text-gray-500 text-lg line-through">$99</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                  Save 71%
                </span>
                <span className="text-gray-600">One-time payment • Lifetime access</span>
              </div>
            </div>

            {/* CTA Button */}
            <button 
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=de3289c1-e03f-4665-b7f0-2b705223a01c'}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform mb-8"
            >
              Get Started Now - $29
            </button>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-4 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Secure Payment</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Instant Access</span>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 text-lg mb-4">Everything included:</h3>
              
              <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">Real-Time Collaboration Tools</p>
                  <p className="text-sm text-gray-600">Work together seamlessly with your team in real-time</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">Advanced Analytics & Reporting</p>
                  <p className="text-sm text-gray-600">Deep insights with customizable dashboards and reports</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">100+ App Integrations</p>
                  <p className="text-sm text-gray-600">Connect with all your favorite tools and platforms</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">Enterprise-Grade Security</p>
                  <p className="text-sm text-gray-600">Bank-level encryption and SOC 2 Type II compliance</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">24/7 Priority Support</p>
                  <p className="text-sm text-gray-600">Expert help whenever you need it, day or night</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold">Automated Workflow Engine</p>
                  <p className="text-sm text-gray-600">Save hours with intelligent automation and triggers</p>
                </div>
              </div>
            </div>

            {/* Guarantee */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="w-8 h-8 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <p className="font-semibold text-gray-900">30-Day Money-Back Guarantee</p>
                  <p>Not satisfied? Get a full refund, no questions asked.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Social Proof */}
    <div className="mt-16 text-center">
      <p className="text-gray-600 mb-6">Trusted by over 10,000+ professionals worldwide</p>
      <div className="flex items-center justify-center gap-8 flex-wrap opacity-60">
        <div className="text-2xl font-bold text-gray-400">TechCorp</div>
        <div className="text-2xl font-bold text-gray-400">InnovateCo</div>
        <div className="text-2xl font-bold text-gray-400">FlowTech</div>
        <div className="text-2xl font-bold text-gray-400">SyncLabs</div>
      </div>
    </div>

    {/* FAQ Teaser */}
    <div className="mt-20 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h3>
        <div className="space-y-4">
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer list-none p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">Is this really a one-time payment?</span>
              <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <p className="mt-3 px-4 text-gray-600">Yes! Pay once and get lifetime access to FlowSync Pro. No recurring charges, ever.</p>
          </details>
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer list-none p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">What if I need help getting started?</span>
              <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <p className="mt-3 px-4 text-gray-600">Our 24/7 support team is here to help! Plus, you'll get access to comprehensive documentation and video tutorials.</p>
          </details>
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer list-none p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <span className="font-semibold text-gray-900">Can I upgrade or add team members later?</span>
              <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <p className="mt-3 px-4 text-gray-600">Absolutely! You can add unlimited team members and scale as your business grows.</p>
          </details>
        </div>
      </div>
    </div>
  </div>
</div>
  );
}