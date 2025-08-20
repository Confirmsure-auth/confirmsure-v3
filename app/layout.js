/**
 * Root Layout Component
 * 
 * This is the root layout for the entire Next.js application.
 * It wraps all pages and provides global configuration including:
 * - HTML structure and meta tags
 * - Global styles and fonts
 * - Theme providers and context
 * - Analytics and monitoring scripts
 * - SEO and social media optimization
 * 
 * Architecture Decision: Using App Router (not Pages Router) because:
 * 1. Better performance with React Server Components
 * 2. Simplified data fetching with async/await
 * 3. Improved routing with layouts and nested routes
 * 4. Built-in loading and error states
 * 
 * @see https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts
 */

import { Inter } from 'next/font/google'
import './globals.css'

/**
 * Font Configuration
 * 
 * Using Inter as the primary font for its excellent readability
 * and modern appearance. Variable font for optimal performance.
 * 
 * Why Inter?
 * - Designed specifically for computer screens
 * - Excellent readability at small sizes
 * - Wide language support
 * - Variable font reduces file size
 * 
 * Performance: Next.js automatically optimizes and self-hosts the font,
 * eliminating external requests and improving load times.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // Prevents invisible text during font load
  variable: '--font-inter', // CSS variable for the font
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
})

/**
 * Metadata Configuration
 * 
 * Static metadata that applies to all pages unless overridden.
 * This includes SEO tags, Open Graph, Twitter Cards, and more.
 * 
 * SEO Strategy:
 * - Clear, descriptive titles and descriptions
 * - Structured data for search engines
 * - Social media optimization for sharing
 * - Mobile-friendly viewport settings
 */
export const metadata = {
  // Basic Metadata
  title: {
    default: 'ConfirmSure - Anti-Counterfeiting Visual Verification System',
    template: '%s | ConfirmSure', // Page-specific titles will use this template
  },
  description: 'Protect your brand and customers from counterfeit products with ConfirmSure\'s advanced visual verification technology. Instant authentication through unique visual markers.',
  
  // SEO Keywords (while not directly used by Google, helpful for other search engines)
  keywords: [
    'anti-counterfeiting',
    'product authentication',
    'brand protection',
    'visual verification',
    'counterfeit detection',
    'product security',
    'QR code verification',
    'authentic products',
    'supply chain security',
    'consumer protection'
  ],
  
  // Author and Publisher Information
  authors: [{ name: 'ConfirmSure Team' }],
  creator: 'ConfirmSure',
  publisher: 'ConfirmSure Inc.',
  
  // Application Information
  applicationName: 'ConfirmSure',
  generator: 'Next.js',
  
  // Robots and Crawling Directives
  robots: {
    index: true, // Allow search engine indexing
    follow: true, // Follow links on the page
    nocache: false, // Allow caching
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false, // Allow image indexing
      'max-video-preview': -1, // No limit on video preview
      'max-image-preview': 'large', // Large image previews
      'max-snippet': -1, // No limit on text snippet
    },
  },
  
  // Canonical URL (prevents duplicate content issues)
  metadataBase: new URL('https://confirmsure.com'),
  
  // Open Graph Metadata (Facebook, LinkedIn, etc.)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['es_ES', 'fr_FR', 'de_DE', 'zh_CN'], // Multi-language support
    siteName: 'ConfirmSure',
    title: 'ConfirmSure - Stop Counterfeits, Protect Your Brand',
    description: 'Advanced anti-counterfeiting technology using visual verification to protect brands and consumers from fake products.',
    url: 'https://confirmsure.com',
    images: [
      {
        url: '/og-image.png', // 1200x630px recommended
        width: 1200,
        height: 630,
        alt: 'ConfirmSure - Visual Product Verification',
        type: 'image/png',
      },
      {
        url: '/og-image-square.png', // 1200x1200px for Instagram
        width: 1200,
        height: 1200,
        alt: 'ConfirmSure Logo',
        type: 'image/png',
      }
    ],
  },
  
  // Twitter Card Metadata
  twitter: {
    card: 'summary_large_image', // Large image card for better visibility
    site: '@confirmsure', // Twitter handle
    creator: '@confirmsure',
    title: 'ConfirmSure - Anti-Counterfeiting Technology',
    description: 'Protect your brand with visual verification technology',
    images: ['/twitter-card.png'], // 1200x600px recommended
  },
  
  // Icons and Favicons
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#3b82f6' },
    ],
  },
  
  // Web App Manifest
  manifest: '/manifest.json',
  
  // Theme Color (browser UI color on mobile)
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  
  // Viewport Settings (responsive design)
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5, // Allow zooming for accessibility
    userScalable: true,
  },
  
  // Verification Tags (for webmaster tools)
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
    bing: 'bing-verification-code',
  },
  
  // Category (for app stores and directories)
  category: 'business',
  
  // Classification (for parental controls)
  classification: 'business',
  
  // Format Detection (disable automatic phone number detection)
  formatDetection: {
    telephone: false, // Prevents iOS from making phone numbers clickable
    email: false,
    address: false,
  },
  
  // Apple Web App Settings
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ConfirmSure',
  },
  
  // Alternate Languages (for international SEO)
  alternates: {
    canonical: 'https://confirmsure.com',
    languages: {
      'en-US': 'https://confirmsure.com/en-US',
      'es-ES': 'https://confirmsure.com/es-ES',
      'fr-FR': 'https://confirmsure.com/fr-FR',
      'de-DE': 'https://confirmsure.com/de-DE',
      'zh-CN': 'https://confirmsure.com/zh-CN',
    },
  },
}

/**
 * Viewport Configuration
 * 
 * Controls how the site appears on mobile devices.
 * These settings ensure optimal mobile experience.
 */
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover', // For devices with notches (iPhone X+)
}

/**
 * Root Layout Component
 * 
 * The main layout wrapper for all pages in the application.
 * This component is rendered once and persists across navigation.
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components (pages)
 */
export default function RootLayout({ children }) {
  return (
    <html 
      lang="en" 
      className={inter.variable}
      // Suppress hydration warnings for theme detection
      suppressHydrationWarning
    >
      <head>
        {/* 
          Critical Metadata 
          These tags should load first for optimal performance
        */}
        
        {/* Character encoding - must be first */}
        <meta charSet="utf-8" />
        
        {/* DNS Prefetch for external domains 
            Speeds up external resource loading */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://api.confirmsure.com" />
        
        {/* Preconnect to external domains 
            Establishes early connections for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Security Headers 
            Additional security measures beyond Next.js config */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        
        {/* PWA Configuration 
            Makes the app installable on mobile devices */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Theme Color for Browser UI */}
        <meta name="theme-color" content="#3b82f6" />
        
        {/* Structured Data (JSON-LD) 
            Helps search engines understand the business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ConfirmSure',
              description: 'Anti-counterfeiting technology company',
              url: 'https://confirmsure.com',
              logo: 'https://confirmsure.com/logo.png',
              sameAs: [
                'https://twitter.com/confirmsure',
                'https://linkedin.com/company/confirmsure',
                'https://facebook.com/confirmsure',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+1-555-123-4567',
                contactType: 'customer service',
                availableLanguage: ['English', 'Spanish', 'French', 'German', 'Chinese'],
              },
            }),
          }}
        />
        
        {/* Product Schema 
            Describes the anti-counterfeiting service */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: 'ConfirmSure Visual Verification System',
              description: 'Advanced anti-counterfeiting technology using visual markers',
              brand: {
                '@type': 'Brand',
                name: 'ConfirmSure',
              },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'USD',
                price: 'Contact for pricing',
                availability: 'https://schema.org/InStock',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                reviewCount: '256',
              },
            }),
          }}
        />
      </head>
      
      <body 
        className={`
          ${inter.className}
          antialiased
          min-h-screen
          flex
          flex-col
          bg-background
          text-foreground
        `}
      >
        {/* Skip to main content link for accessibility */}
        <a 
          href="#main-content" 
          className="skip-link"
          // Hidden until focused via keyboard navigation
        >
          Skip to main content
        </a>
        
        {/* Theme Detection Script 
            Runs before React hydration to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Theme detection and application
              // This script runs before React to prevent theme flash
              (function() {
                try {
                  // Check for saved theme preference
                  const savedTheme = localStorage.getItem('theme');
                  
                  // Check system preference
                  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  
                  // Apply theme (saved preference takes priority)
                  const theme = savedTheme || systemTheme;
                  
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                  
                  // Save the theme for consistency
                  if (!savedTheme) {
                    localStorage.setItem('theme', theme);
                  }
                } catch (e) {
                  // Fail silently if localStorage is not available
                  console.warn('Theme detection failed:', e);
                }
              })();
            `,
          }}
        />
        
        {/* Main Application Content */}
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        
        {/* Analytics Scripts 
            Load after main content for better performance */}
        {process.env.NODE_ENV === 'production' && (
          <>
            {/* Google Analytics 4 */}
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
            
            {/* Error Tracking (Sentry or similar) */}
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  // Error tracking initialization
                  window.addEventListener('error', function(event) {
                    // Log errors to monitoring service
                    console.error('Global error:', event.error);
                    // In production, send to error tracking service
                  });
                  
                  window.addEventListener('unhandledrejection', function(event) {
                    // Log unhandled promise rejections
                    console.error('Unhandled promise rejection:', event.reason);
                    // In production, send to error tracking service
                  });
                `,
              }}
            />
          </>
        )}
        
        {/* Performance Monitoring 
            Tracks Core Web Vitals for user experience */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Web Vitals monitoring
              if (typeof window !== 'undefined') {
                // Track page visibility changes
                document.addEventListener('visibilitychange', function() {
                  if (document.visibilityState === 'hidden') {
                    // Send any pending analytics
                    if (window.gtag) {
                      gtag('event', 'page_visibility', {
                        state: 'hidden',
                        time: new Date().toISOString()
                      });
                    }
                  }
                });
                
                // Track performance metrics
                if ('PerformanceObserver' in window) {
                  try {
                    // Largest Contentful Paint
                    const lcpObserver = new PerformanceObserver((entryList) => {
                      const entries = entryList.getEntries();
                      const lastEntry = entries[entries.length - 1];
                      console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
                    });
                    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
                    
                    // First Input Delay
                    const fidObserver = new PerformanceObserver((entryList) => {
                      const entries = entryList.getEntries();
                      entries.forEach((entry) => {
                        console.log('FID:', entry.processingStart - entry.startTime);
                      });
                    });
                    fidObserver.observe({ entryTypes: ['first-input'] });
                    
                    // Cumulative Layout Shift
                    const clsObserver = new PerformanceObserver((entryList) => {
                      let clsScore = 0;
                      entryList.getEntries().forEach((entry) => {
                        if (!entry.hadRecentInput) {
                          clsScore += entry.value;
                        }
                      });
                      console.log('CLS:', clsScore);
                    });
                    clsObserver.observe({ entryTypes: ['layout-shift'] });
                  } catch (e) {
                    console.warn('Performance monitoring failed:', e);
                  }
                }
              }
            `,
          }}
        />
      </body>
    </html>
  )
}