/**
 * Footer Component
 * 
 * The main footer for the ConfirmSure application.
 * Contains important links, contact information, and legal pages.
 * 
 * Design Decisions:
 * - Dark theme for visual contrast with main content
 * - Organized into logical sections for easy navigation
 * - Social proof elements (certifications, partnerships)
 * - SEO-friendly link structure
 * - Responsive design with mobile-optimized layout
 * 
 * Business Functions:
 * - Builds trust through transparency (contact info, legal pages)
 * - Provides secondary navigation for important pages
 * - Showcases certifications and partnerships
 * - Improves SEO with internal linking
 * - Reduces bounce rate with additional navigation options
 * 
 * Accessibility Features:
 * - Semantic HTML structure with proper headings
 * - High contrast text for readability
 * - Keyboard navigation support
 * - Screen reader friendly labels
 */

import Link from 'next/link'
import Image from 'next/image'
import { 
  Shield, 
  Mail, 
  Phone, 
  MapPin,
  Twitter,
  LinkedIn,
  Facebook,
  Youtube,
  ArrowRight,
  Globe,
  Lock,
  Award,
  CheckCircle,
  ExternalLink
} from 'lucide-react'

/**
 * Footer Link Sections
 * 
 * Organized navigation structure for the footer.
 * Each section serves specific user needs and business goals.
 */
const FOOTER_SECTIONS = [
  {
    title: 'Solutions',
    links: [
      { label: 'Visual Verification', href: '/solutions/visual-verification' },
      { label: 'Enterprise Platform', href: '/solutions/enterprise' },
      { label: 'API Integration', href: '/solutions/api' },
      { label: 'Custom Solutions', href: '/solutions/custom' },
      { label: 'Pricing', href: '/pricing' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/docs/api' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Blog', href: '/blog' },
      { label: 'Webinars', href: '/webinars' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Partners', href: '/partners' },
      { label: 'Contact', href: '/contact' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Security', href: '/security' },
      { label: 'Compliance', href: '/compliance' }
    ]
  }
]

/**
 * Social Media Links
 * 
 * Social media presence for brand awareness and customer engagement.
 */
const SOCIAL_LINKS = [
  {
    name: 'Twitter',
    href: 'https://twitter.com/confirmsure',
    icon: Twitter,
    color: 'hover:text-sky-400'
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/confirmsure',
    icon: LinkedIn,
    color: 'hover:text-blue-600'
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/confirmsure',
    icon: Facebook,
    color: 'hover:text-blue-500'
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/confirmsure',
    icon: Youtube,
    color: 'hover:text-red-500'
  }
]

/**
 * Certifications and Compliance
 * 
 * Trust signals showing security and compliance standards.
 */
const CERTIFICATIONS = [
  {
    name: 'SOC 2 Type II',
    description: 'Security controls for customer data',
    icon: Lock
  },
  {
    name: 'ISO 27001',
    description: 'Information security management',
    icon: Shield
  },
  {
    name: 'GDPR Compliant',
    description: 'European data protection standards',
    icon: CheckCircle
  },
  {
    name: 'AWS Partner',
    description: 'Cloud infrastructure partner',
    icon: Award
  }
]

/**
 * Footer Component
 * 
 * Comprehensive site footer with navigation, contact info, and trust signals.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-neutral-900 text-neutral-100">
      {/* Newsletter Signup Section */}
      <div className="border-b border-neutral-800">
        <div className="container py-12">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-white">
                Stay Updated on Anti-Counterfeiting
              </h2>
              <p className="text-neutral-400">
                Get the latest insights on brand protection, industry trends, and product updates.
              </p>
            </div>
            
            {/* Newsletter Form */}
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 transition-all duration-200 shadow-elevation-2"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            
            <p className="text-xs text-neutral-500">
              No spam. Unsubscribe at any time. Read our{' '}
              <Link href="/privacy" className="text-primary-400 hover:text-primary-300 underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
      
      {/* Main Footer Content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logo and Brand */}
            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded-lg"
              >
                {/* Logo Icon */}
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500 rounded-lg blur-lg opacity-30 group-hover:opacity-40 transition-opacity" />
                  <div className="relative bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg p-2 shadow-elevation-2">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                {/* Brand Name */}
                <div className="font-bold text-xl text-white">
                  ConfirmSure
                </div>
              </Link>
              
              <p className="text-neutral-400 max-w-sm">
                Protecting brands and consumers from counterfeit products through 
                advanced visual verification technology.
              </p>
            </div>
            
            {/* Contact Information */}
            <div className="space-y-3">
              <h3 className="font-semibold text-white">Contact Us</h3>
              
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-neutral-400 flex-shrink-0" />
                  <a 
                    href="mailto:hello@confirmsure.com"
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    hello@confirmsure.com
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-neutral-400 flex-shrink-0" />
                  <a 
                    href="tel:+1-555-123-4567"
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-neutral-400 flex-shrink-0 mt-0.5" />
                  <div className="text-neutral-400">
                    <div>123 Innovation Drive</div>
                    <div>San Francisco, CA 94105</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="space-y-3">
              <h3 className="font-semibold text-white">Follow Us</h3>
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-400 ${social.color} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Navigation Sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="font-semibold text-white">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      {/* Certifications Section */}
      <div className="border-t border-neutral-800">
        <div className="container py-8">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-semibold text-white mb-2">Security & Compliance</h3>
              <p className="text-sm text-neutral-400">
                ConfirmSure meets the highest standards for security and data protection
              </p>
            </div>
            
            {/* Certification Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="flex flex-col items-center p-4 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors duration-200 group"
                >
                  <cert.icon className="h-8 w-8 text-primary-400 mb-2 group-hover:text-primary-300 transition-colors" />
                  <div className="text-center">
                    <div className="font-medium text-white text-sm">{cert.name}</div>
                    <div className="text-xs text-neutral-400 mt-1">{cert.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-sm text-neutral-400">
              © {currentYear} ConfirmSure, Inc. All rights reserved.
            </div>
            
            {/* Additional Links */}
            <div className="flex items-center gap-6">
              <Link
                href="/status"
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
                System Status
              </Link>
              
              <Link
                href="/sitemap.xml"
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
                target="_blank"
              >
                Sitemap
                <ExternalLink className="h-3 w-3" />
              </Link>
              
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <Globe className="h-3 w-3" />
                <span>Made with ❤️ in San Francisco</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Structured Data for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'ConfirmSure',
            url: 'https://confirmsure.com',
            logo: 'https://confirmsure.com/logo.png',
            description: 'Anti-counterfeiting technology company providing visual verification solutions',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '123 Innovation Drive',
              addressLocality: 'San Francisco',
              addressRegion: 'CA',
              postalCode: '94105',
              addressCountry: 'US',
            },
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+1-555-123-4567',
              contactType: 'customer service',
              email: 'hello@confirmsure.com',
              availableLanguage: 'English',
            },
            sameAs: [
              'https://twitter.com/confirmsure',
              'https://linkedin.com/company/confirmsure',
              'https://facebook.com/confirmsure',
              'https://youtube.com/confirmsure',
            ],
          }),
        }}
      />
    </footer>
  )
}