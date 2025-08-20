/**
 * Homepage Component
 * 
 * The main landing page for ConfirmSure - the first touchpoint for visitors.
 * This page is optimized for conversion with clear value propositions,
 * trust signals, and calls-to-action.
 * 
 * Page Structure:
 * 1. Hero Section - Immediate value proposition
 * 2. Problem Statement - Why anti-counterfeiting matters
 * 3. Solution Overview - How ConfirmSure works
 * 4. Features Grid - Key capabilities
 * 5. Social Proof - Trust indicators
 * 6. CTA Section - Drive conversions
 * 
 * Conversion Optimization:
 * - Above-the-fold CTA visibility
 * - Progressive disclosure of information
 * - Trust signals throughout
 * - Clear benefit statements
 * - Minimal cognitive load
 * 
 * Performance Considerations:
 * - Lazy load below-fold images
 * - Optimize hero image with priority loading
 * - Minimize initial JavaScript execution
 */

import Image from 'next/image'
import Link from 'next/link'
import { 
  Shield, 
  QrCode, 
  CheckCircle, 
  AlertTriangle,
  ArrowRight,
  Zap,
  Lock,
  Eye,
  Users,
  TrendingUp,
  Award,
  Globe,
  Smartphone,
  Camera,
  Database,
  BarChart3,
  Clock,
  DollarSign
} from 'lucide-react'

/**
 * Metadata for Homepage
 * 
 * Optimized for search engines and social sharing.
 * This is often the most important page for SEO.
 */
export const metadata = {
  title: 'ConfirmSure - Stop Counterfeits with Visual Verification Technology',
  description: 'Protect your brand and customers from counterfeit products. ConfirmSure uses advanced visual verification technology to instantly authenticate products through unique markers.',
  keywords: 'anti-counterfeiting, brand protection, product authentication, visual verification, counterfeit detection',
  openGraph: {
    title: 'ConfirmSure - Advanced Anti-Counterfeiting Technology',
    description: 'Stop counterfeits before they damage your brand. Visual verification technology that protects products and consumers.',
    images: ['/og-homepage.png'],
  },
}

/**
 * Homepage Component
 * 
 * Professional landing page with conversion-focused design.
 * Every section is crafted to build trust and drive action.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* HERO SECTION
          First impression - must immediately communicate value */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-success-50">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        {/* Hero Content */}
        <div className="container relative z-10 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Value Proposition */}
            <div className="space-y-8">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-success-100 text-success-800 rounded-full text-sm font-medium">
                <Shield className="h-4 w-4" />
                Trusted by 500+ Global Brands
              </div>
              
              {/* Main Headline - Clear value proposition */}
              <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                Stop <span className="text-danger-600">Counterfeits</span> Before They{' '}
                <span className="text-primary-600">Damage Your Brand</span>
              </h1>
              
              {/* Subheadline - Explain the solution */}
              <p className="text-xl text-neutral-600 leading-relaxed">
                ConfirmSure's visual verification technology instantly authenticates products 
                using unique markers, protecting your customers and revenue from fake products.
              </p>
              
              {/* Key Benefits List */}
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-success-600 flex-shrink-0" />
                  <span className="text-neutral-700">99.9% authentication accuracy</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-success-600 flex-shrink-0" />
                  <span className="text-neutral-700">Instant verification via smartphone</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-success-600 flex-shrink-0" />
                  <span className="text-neutral-700">No special equipment required</span>
                </li>
              </ul>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/product/demo"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 
                           bg-primary-600 text-white font-semibold rounded-lg 
                           hover:bg-primary-700 focus:outline-none focus:ring-2 
                           focus:ring-primary-500 focus:ring-offset-2 transition-all 
                           duration-200 shadow-elevation-3 hover:shadow-elevation-4"
                >
                  See Live Demo
                  <ArrowRight className="h-5 w-5" />
                </Link>
                
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 
                           bg-white text-primary-600 font-semibold rounded-lg 
                           border-2 border-primary-600 hover:bg-primary-50 
                           focus:outline-none focus:ring-2 focus:ring-primary-500 
                           focus:ring-offset-2 transition-all duration-200"
                >
                  Get Started
                </Link>
              </div>
              
              {/* Social Proof */}
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full bg-neutral-300 border-2 border-white"
                      aria-label={`Customer ${i}`}
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-neutral-900">2M+ Products Protected</div>
                  <div className="text-neutral-600">Across 50+ countries</div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Hero Visual */}
            <div className="relative">
              {/* Floating Elements for visual interest */}
              <div className="absolute -top-4 -right-4 bg-success-500 rounded-full p-3 shadow-elevation-3 animate-bounce-slow">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-danger-500 rounded-full p-3 shadow-elevation-3 animate-pulse-slow">
                <AlertTriangle className="h-8 w-8 text-white" />
              </div>
              
              {/* Main Hero Image */}
              <div className="relative bg-white rounded-2xl shadow-elevation-4 overflow-hidden">
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-success-100 flex items-center justify-center">
                  {/* Placeholder for hero image */}
                  <div className="text-center space-y-4 p-8">
                    <QrCode className="h-32 w-32 text-primary-600 mx-auto" />
                    <p className="text-lg font-semibold text-neutral-700">
                      Scan. Verify. Protect.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* PROBLEM STATEMENT SECTION
          Educate visitors about the counterfeiting problem */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold text-neutral-900">
              Counterfeiting is a $2 Trillion Problem
            </h2>
            <p className="text-xl text-neutral-600">
              Fake products damage brand reputation, hurt revenues, and endanger consumers. 
              Traditional solutions are expensive, complex, and ineffective.
            </p>
          </div>
          
          {/* Problem Statistics */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-danger-100">
                <DollarSign className="h-8 w-8 text-danger-600" />
              </div>
              <div className="text-3xl font-bold text-neutral-900">$2.3T</div>
              <div className="text-neutral-600">Annual economic impact</div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-danger-100">
                <Users className="h-8 w-8 text-danger-600" />
              </div>
              <div className="text-3xl font-bold text-neutral-900">1 in 5</div>
              <div className="text-neutral-600">Consumers buy fakes unknowingly</div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-danger-100">
                <TrendingUp className="h-8 w-8 text-danger-600" />
              </div>
              <div className="text-3xl font-bold text-neutral-900">15%</div>
              <div className="text-neutral-600">Annual growth in counterfeiting</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* HOW IT WORKS SECTION
          Explain the solution in simple steps */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold text-neutral-900">
              How ConfirmSure Works
            </h2>
            <p className="text-xl text-neutral-600">
              Simple, secure, and scalable anti-counterfeiting technology
            </p>
          </div>
          
          {/* Process Steps */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-elevation-2 p-8 hover:shadow-elevation-3 transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <Camera className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-200">01</div>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  Factory Registration
                </h3>
                <p className="text-neutral-600">
                  Each product receives unique visual markers at manufacturing. 
                  Multiple photos capture these markers from different angles.
                </p>
              </div>
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-neutral-200" />
            </div>
            
            {/* Step 2 */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-elevation-2 p-8 hover:shadow-elevation-3 transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <QrCode className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-200">02</div>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  QR Code Generation
                </h3>
                <p className="text-neutral-600">
                  A unique QR code links to the product's authentication page, 
                  displaying factory photos for comparison.
                </p>
              </div>
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-neutral-200" />
            </div>
            
            {/* Step 3 */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-elevation-2 p-8 hover:shadow-elevation-3 transition-shadow duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-full bg-success-100 flex items-center justify-center">
                    <Smartphone className="h-6 w-6 text-success-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-200">03</div>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  Consumer Verification
                </h3>
                <p className="text-neutral-600">
                  Customers scan the QR code and compare their product with 
                  factory photos to instantly verify authenticity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FEATURES SECTION
          Highlight key capabilities and benefits */}
      <section className="py-20 bg-neutral-50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold text-neutral-900">
              Enterprise-Grade Features
            </h2>
            <p className="text-xl text-neutral-600">
              Everything you need to protect your brand at scale
            </p>
          </div>
          
          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-300">
              <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Instant Verification
              </h3>
              <p className="text-neutral-600">
                No apps or special equipment needed. Works with any smartphone camera.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-300">
              <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Tamper-Proof Security
              </h3>
              <p className="text-neutral-600">
                Cryptographically secured markers that can't be replicated or transferred.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-300">
              <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Visual Authentication
              </h3>
              <p className="text-neutral-600">
                Human-verifiable markers that consumers can see and understand.
              </p>
            </div>
            
            {/* Feature 4 */}
            <div className="bg-white rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-300">
              <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <Database className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Cloud Infrastructure
              </h3>
              <p className="text-neutral-600">
                Scalable cloud storage with 99.99% uptime SLA and global CDN.
              </p>
            </div>
            
            {/* Feature 5 */}
            <div className="bg-white rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-300">
              <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Analytics Dashboard
              </h3>
              <p className="text-neutral-600">
                Real-time insights into verification attempts and counterfeit detection.
              </p>
            </div>
            
            {/* Feature 6 */}
            <div className="bg-white rounded-xl p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-300">
              <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Global Scale
              </h3>
              <p className="text-neutral-600">
                Deploy across multiple countries with localization and compliance support.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* SOCIAL PROOF SECTION
          Build trust with testimonials and logos */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
            <h2 className="text-4xl font-bold text-neutral-900">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-neutral-600">
              Join hundreds of brands protecting their products with ConfirmSure
            </p>
          </div>
          
          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center mb-16">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-12 w-32 bg-neutral-200 rounded animate-pulse" />
            ))}
          </div>
          
          {/* Testimonials */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-neutral-50 rounded-xl p-8">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Award key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-neutral-700 mb-6">
                "ConfirmSure reduced our counterfeit rate by 95% in just 6 months. 
                The ROI was immediate and substantial."
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-neutral-300" />
                <div>
                  <div className="font-semibold text-neutral-900">Sarah Chen</div>
                  <div className="text-sm text-neutral-600">VP Security, TechCorp</div>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-neutral-50 rounded-xl p-8">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Award key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-neutral-700 mb-6">
                "The visual verification approach is genius. Our customers love the 
                transparency and simplicity."
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-neutral-300" />
                <div>
                  <div className="font-semibold text-neutral-900">Michael Torres</div>
                  <div className="text-sm text-neutral-600">CEO, LuxuryBrand</div>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-neutral-50 rounded-xl p-8">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Award key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <p className="text-neutral-700 mb-6">
                "Implementation was seamless and support has been exceptional. 
                Best decision we made for brand protection."
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-neutral-300" />
                <div>
                  <div className="font-semibold text-neutral-900">Emily Johnson</div>
                  <div className="text-sm text-neutral-600">Director, GlobalRetail</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA SECTION
          Final push for conversion */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-white">
              Ready to Protect Your Brand?
            </h2>
            <p className="text-xl text-primary-100">
              Join hundreds of companies using ConfirmSure to eliminate counterfeits 
              and protect their customers.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 
                         bg-white text-primary-600 font-semibold rounded-lg 
                         hover:bg-neutral-50 focus:outline-none focus:ring-2 
                         focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600 
                         transition-all duration-200 shadow-elevation-3"
              >
                Schedule Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
              
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 
                         bg-primary-700 text-white font-semibold rounded-lg 
                         border-2 border-white/20 hover:bg-primary-800 
                         focus:outline-none focus:ring-2 focus:ring-white 
                         focus:ring-offset-2 focus:ring-offset-primary-600 
                         transition-all duration-200"
              >
                View Pricing
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-primary-100 text-sm pt-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Setup in 24 hours
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Enterprise security
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Dedicated support
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}