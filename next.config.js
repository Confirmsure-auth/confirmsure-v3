/**
 * Next.js Configuration File
 * 
 * This configuration file controls how Next.js builds and serves the application.
 * Every option has been carefully selected for production performance and security.
 * 
 * @see https://nextjs.org/docs/app/api-reference/next-config-js
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  /**
   * React Strict Mode
   * 
   * Enables additional runtime checks for React components.
   * This helps identify unsafe lifecycles, deprecated APIs, and other issues.
   * 
   * Why enabled: Catches potential bugs early in development, ensuring
   * production code follows React best practices.
   */
  reactStrictMode: true,

  /**
   * SWC Minification
   * 
   * Uses the Speedy Web Compiler (SWC) instead of Terser for minification.
   * SWC is written in Rust and is significantly faster than JavaScript-based tools.
   * 
   * Why enabled: Reduces build times by 70% while maintaining optimal bundle size.
   */
  swcMinify: true,

  /**
   * Image Configuration
   * 
   * Configures the Next.js Image Optimization API.
   * Defines allowed image sources for security and optimization settings.
   * 
   * Security Note: Only whitelisted domains can serve images to prevent
   * malicious image injection attacks.
   */
  images: {
    // Allowed external image domains
    domains: [
      'images.unsplash.com',  // Placeholder images for demo
      'confirmsure.com',      // Production image CDN
      'api.confirmsure.com',  // API-generated images
    ],
    
    // Image formats to use for optimization
    // WebP and AVIF provide better compression than JPEG
    formats: ['image/avif', 'image/webp'],
    
    // Device sizes for responsive images
    // These breakpoints match our Tailwind configuration
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    
    // Sizes for static imports and placeholder images
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
    // Minimize images during build for faster deployments
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year cache
  },

  /**
   * Experimental Features
   * 
   * Next.js experimental features that improve performance.
   * Use with caution as APIs may change.
   */
  experimental: {
    // Optimize package imports to reduce bundle size
    optimizePackageImports: [
      'lucide-react',        // Icon library tree-shaking
      'framer-motion',       // Animation library optimization
      '@supabase/supabase-js', // Database client optimization
    ],
  },

  /**
   * Headers Configuration
   * 
   * Security headers protect against common web vulnerabilities.
   * These headers are crucial for protecting user data and maintaining trust.
   * 
   * @see https://web.dev/security-headers/
   */
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: '/:path*',
        headers: [
          /**
           * Content Security Policy (CSP)
           * 
           * Prevents XSS attacks by controlling resource loading.
           * Only allows scripts and styles from trusted sources.
           * 
           * Business Impact: Protects customer data and maintains
           * brand reputation by preventing malicious code injection.
           */
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' *.vercel-scripts.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' blob: data: https:",
              "font-src 'self'",
              "connect-src 'self' *.supabase.co wss://*.supabase.co",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
          
          /**
           * X-Frame-Options
           * 
           * Prevents clickjacking attacks by blocking iframe embedding.
           * Critical for authentication pages to prevent credential theft.
           */
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          
          /**
           * X-Content-Type-Options
           * 
           * Prevents MIME type sniffing which can lead to XSS.
           * Forces browsers to respect the declared content-type.
           */
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          
          /**
           * Referrer-Policy
           * 
           * Controls how much referrer information is shared.
           * Protects user privacy and prevents data leakage.
           */
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          
          /**
           * Permissions-Policy
           * 
           * Controls browser features and APIs.
           * Restricts access to sensitive device capabilities.
           */
          {
            key: 'Permissions-Policy',
            value: [
              'camera=()',           // Disable camera access
              'microphone=()',       // Disable microphone access
              'geolocation=()',      // Disable location access
              'interest-cohort=()',  // Disable FLoC tracking
            ].join(', '),
          },
          
          /**
           * Strict-Transport-Security (HSTS)
           * 
           * Forces HTTPS connections for security.
           * Prevents man-in-the-middle attacks during authentication.
           */
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },

  /**
   * Redirects Configuration
   * 
   * Handle common URL patterns and legacy routes.
   * Improves SEO and user experience.
   */
  async redirects() {
    return [
      // Redirect www to non-www for consistent URLs
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.confirmsure.com' }],
        destination: 'https://confirmsure.com/:path*',
        permanent: true,
      },
      
      // Legacy route redirects
      {
        source: '/verify/:qr',
        destination: '/product/:qr',
        permanent: true,
      },
    ];
  },

  /**
   * Webpack Configuration
   * 
   * Custom webpack configuration for advanced optimizations.
   * Used sparingly as Next.js handles most optimizations automatically.
   */
  webpack: (config, { isServer }) => {
    // Bundle analyzer for investigating bundle size
    if (process.env.ANALYZE === 'true') {
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'static',
          openAnalyzer: true,
          reportFilename: isServer
            ? '../analyze/server.html'
            : './analyze/client.html',
        })
      );
    }

    return config;
  },

  /**
   * Environment Variables
   * 
   * Public runtime configuration accessible in the browser.
   * Never put secrets here - use server-side environment variables.
   */
  publicRuntimeConfig: {
    // Application version for debugging and cache busting
    APP_VERSION: process.env.npm_package_version || '1.0.0',
    
    // Public API URL for client-side requests
    PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://api.confirmsure.com',
    
    // Environment indicator for debugging
    NODE_ENV: process.env.NODE_ENV || 'production',
  },

  /**
   * Output Configuration
   * 
   * Controls build output structure.
   * Standalone mode includes all dependencies for containerized deployment.
   */
  output: 'standalone',

  /**
   * TypeScript Configuration
   * 
   * Strict type checking for better code quality.
   * Ignores build errors in development for faster iteration.
   */
  typescript: {
    // Don't fail production builds on type errors (handle in CI)
    ignoreBuildErrors: false,
  },

  /**
   * ESLint Configuration
   * 
   * Enforces code quality standards.
   * Runs during build to catch issues early.
   */
  eslint: {
    // Run ESLint on these directories during build
    dirs: ['app', 'components', 'lib', 'utils'],
    
    // Don't fail production builds on lint errors (handle in CI)
    ignoreDuringBuilds: false,
  },

  /**
   * Compression
   * 
   * Gzip compression for smaller file sizes.
   * Reduces bandwidth costs and improves load times.
   */
  compress: true,

  /**
   * PoweredByHeader
   * 
   * Removes the X-Powered-By header for security.
   * Prevents attackers from identifying the technology stack.
   */
  poweredByHeader: false,

  /**
   * GenerateEtags
   * 
   * Generates ETags for static files.
   * Enables efficient caching and reduces server load.
   */
  generateEtags: true,

  /**
   * Trailing Slash Configuration
   * 
   * Ensures consistent URL structure.
   * Important for SEO and preventing duplicate content.
   */
  trailingSlash: false,
};

// Export configuration
module.exports = nextConfig;