/**
 * 404 Not Found Page Component
 * 
 * This page is displayed when a user navigates to a non-existent route.
 * In the context of an anti-counterfeiting system, this could indicate:
 * 1. An invalid QR code scan
 * 2. A removed or expired product page
 * 3. A typo in the URL
 * 4. A potential security threat (someone probing for vulnerabilities)
 * 
 * Design Decisions:
 * - Security-focused messaging to build trust
 * - Clear guidance on what to do next
 * - Links to report suspicious activity
 * - Maintains brand consistency even in error states
 * 
 * Business Impact:
 * - Reduces customer confusion and support tickets
 * - Provides opportunity to educate about counterfeits
 * - Maintains professional appearance even in error states
 */

import Link from 'next/link'
import { 
  AlertTriangle, 
  Home, 
  Search, 
  Shield, 
  HelpCircle,
  ArrowLeft,
  QrCode
} from 'lucide-react'

/**
 * Metadata for 404 Page
 * 
 * Important for SEO even on error pages.
 * Helps search engines understand this is an error page.
 */
export const metadata = {
  title: 'Page Not Found - ConfirmSure',
  description: 'The page you are looking for could not be found. This may indicate an invalid product code or expired verification link.',
  robots: {
    index: false, // Don't index error pages
    follow: true, // But do follow links on the page
  },
}

/**
 * Not Found Page Component
 * 
 * Provides helpful information and navigation options when a page is not found.
 * Emphasizes security and authenticity to maintain trust.
 */
export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background Pattern 
          Subtle pattern maintains brand consistency */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-success-50 opacity-50" />
      
      {/* Content Container */}
      <div className="relative max-w-2xl w-full space-y-8 text-center">
        {/* Error Icon and Code 
            Large, clear visual indicator of the error */}
        <div className="flex flex-col items-center space-y-4">
          {/* Security Shield with Warning */}
          <div className="relative">
            <div className="absolute inset-0 bg-danger-500 rounded-full blur-3xl opacity-20 animate-pulse-slow" />
            <div className="relative bg-white rounded-full p-6 shadow-elevation-3">
              <Shield className="h-16 w-16 text-danger-500" />
              <div className="absolute -top-2 -right-2 bg-danger-500 rounded-full p-2">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
          
          {/* Error Code */}
          <div className="space-y-2">
            <h1 className="text-7xl font-bold text-neutral-900">404</h1>
            <p className="text-2xl font-semibold text-neutral-700">Page Not Found</p>
          </div>
        </div>
        
        {/* Error Explanation 
            Context-specific messaging for anti-counterfeiting system */}
        <div className="space-y-4 max-w-lg mx-auto">
          <p className="text-lg text-neutral-600">
            The verification page you're looking for doesn't exist or has been removed.
          </p>
          
          {/* Possible Reasons Card */}
          <div className="bg-white rounded-xl shadow-elevation-2 p-6 text-left space-y-4">
            <h2 className="text-lg font-semibold text-neutral-900 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary-500" />
              This might happen because:
            </h2>
            
            <ul className="space-y-3 text-neutral-600">
              <li className="flex items-start gap-3">
                <QrCode className="h-5 w-5 text-neutral-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="font-medium">Invalid QR Code:</strong> The product code may be damaged, 
                  incorrectly scanned, or counterfeit.
                </span>
              </li>
              
              <li className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-neutral-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="font-medium">Expired Link:</strong> Verification links may expire 
                  for security reasons after a certain period.
                </span>
              </li>
              
              <li className="flex items-start gap-3">
                <Search className="h-5 w-5 text-neutral-400 mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="font-medium">Typing Error:</strong> There might be a typo in the 
                  URL if you entered it manually.
                </span>
              </li>
            </ul>
          </div>
          
          {/* Security Warning 
              Important for anti-counterfeiting context */}
          <div className="bg-danger-50 border border-danger-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-danger-600 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <p className="text-sm font-medium text-danger-800">
                  Security Notice
                </p>
                <p className="text-sm text-danger-700 mt-1">
                  If you arrived here from a QR code on a product, the product may be counterfeit. 
                  Only buy from authorized retailers and report suspicious products.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons 
            Clear next steps for the user */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Primary Action - Go Home */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white 
                     font-semibold rounded-lg hover:bg-primary-700 focus:outline-none 
                     focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 
                     transition-all duration-200 shadow-elevation-2 hover:shadow-elevation-3"
          >
            <Home className="h-5 w-5" />
            Go to Homepage
          </Link>
          
          {/* Secondary Action - Go Back */}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 
                     font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 
                     transition-all duration-200"
          >
            <ArrowLeft className="h-5 w-5" />
            Go Back
          </button>
          
          {/* Tertiary Action - Report Issue */}
          <Link
            href="/support"
            className="inline-flex items-center gap-2 px-6 py-3 text-neutral-600 
                     font-medium hover:text-neutral-900 transition-colors duration-200"
          >
            <HelpCircle className="h-5 w-5" />
            Get Help
          </Link>
        </div>
        
        {/* Additional Help Text */}
        <div className="pt-8 border-t border-neutral-200">
          <p className="text-sm text-neutral-500">
            Need assistance? Contact our support team at{' '}
            <a 
              href="mailto:support@confirmsure.com" 
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              support@confirmsure.com
            </a>
            {' '}or call{' '}
            <a 
              href="tel:+1-555-123-4567" 
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              +1 (555) 123-4567
            </a>
          </p>
        </div>
        
        {/* Error Tracking Script 
            Log 404 errors for monitoring */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Log 404 error to analytics
              if (typeof window !== 'undefined' && window.gtag) {
                gtag('event', 'error', {
                  error_type: '404',
                  page_path: window.location.pathname,
                  referrer: document.referrer,
                  timestamp: new Date().toISOString()
                });
              }
              
              // Log to error monitoring service
              if (typeof window !== 'undefined' && window.Sentry) {
                window.Sentry.captureMessage('404 Page Not Found', {
                  level: 'warning',
                  tags: {
                    type: '404',
                    url: window.location.href
                  }
                });
              }
            `,
          }}
        />
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 opacity-10">
        <QrCode className="h-24 w-24 text-neutral-400" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-10">
        <Shield className="h-32 w-32 text-neutral-400" />
      </div>
    </main>
  )
}