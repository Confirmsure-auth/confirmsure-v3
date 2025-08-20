/**
 * PostCSS Configuration
 * 
 * PostCSS is a tool for transforming CSS with JavaScript plugins.
 * This configuration defines the CSS processing pipeline for the application.
 * 
 * Processing Order (Important):
 * 1. Tailwind CSS - Generates utility classes
 * 2. Autoprefixer - Adds vendor prefixes for browser compatibility
 * 
 * @see https://postcss.org/
 */

module.exports = {
  plugins: {
    /**
     * Tailwind CSS Plugin
     * 
     * Processes Tailwind directives (@tailwind, @apply, etc.) and generates
     * the final CSS output based on the classes used in your templates.
     * 
     * Why First: Tailwind must run before other PostCSS plugins to ensure
     * its generated CSS is properly processed by subsequent plugins.
     * 
     * Performance Impact: JIT (Just-In-Time) mode generates only the CSS
     * you actually use, reducing build size from ~4MB to ~10KB.
     */
    'tailwindcss': {},

    /**
     * Autoprefixer Plugin
     * 
     * Automatically adds vendor prefixes to CSS rules using values from
     * Can I Use database. This ensures cross-browser compatibility without
     * manually writing prefixed properties.
     * 
     * Examples of what it does:
     * - Transforms: display: flex → display: -webkit-flex; display: flex
     * - Transforms: user-select: none → -webkit-user-select: none; user-select: none
     * 
     * Browser Support: Configured in package.json "browserslist" field
     * Default targets: Last 2 versions of major browsers, > 1% market share
     * 
     * Business Impact: Ensures consistent appearance across all browsers,
     * reducing customer support issues and improving user satisfaction.
     */
    'autoprefixer': {},

    /**
     * Additional PostCSS Plugins (Optional)
     * 
     * Uncomment these plugins as needed for advanced CSS processing:
     */
    
    // CSS Nano - Minification plugin for production builds
    // Reduces CSS size by removing whitespace, comments, and optimizing values
    // Note: Next.js already includes CSS minification, so this is usually unnecessary
    // ...(process.env.NODE_ENV === 'production' ? {
    //   'cssnano': {
    //     preset: ['default', {
    //       discardComments: { removeAll: true },
    //       normalizeWhitespace: true,
    //       colormin: true,
    //       convertValues: true,
    //       reduceIdents: true,
    //     }]
    //   }
    // } : {}),

    // PostCSS Import - Allows @import statements in CSS
    // Useful for organizing styles into multiple files
    // 'postcss-import': {},

    // PostCSS Preset Env - Use future CSS features today
    // Allows using modern CSS that gets transpiled for older browsers
    // 'postcss-preset-env': {
    //   stage: 3,
    //   features: {
    //     'custom-properties': false, // Handled by Tailwind
    //     'nesting-rules': true,      // Enable CSS nesting
    //   }
    // },

    // PostCSS Flexbugs Fixes - Fixes known flexbox bugs
    // Important for consistent flexbox behavior across browsers
    // 'postcss-flexbugs-fixes': {},

    // PostCSS Focus Visible - Polyfill for :focus-visible
    // Improves keyboard navigation accessibility
    // 'postcss-focus-visible': {},
  },
};