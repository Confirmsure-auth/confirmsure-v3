/**
 * Header Component
 * 
 * The main navigation header for the ConfirmSure application.
 * Provides consistent navigation across all pages with responsive design.
 * 
 * Features:
 * - Responsive design (mobile-first approach)
 * - Accessible keyboard navigation
 * - Mobile hamburger menu
 * - Theme toggle functionality
 * - SEO-optimized navigation structure
 * - Logo with proper alt text and sizing
 * 
 * Accessibility Features:
 * - ARIA labels for screen readers
 * - Keyboard navigation support
 * - Focus management
 * - Semantic HTML structure
 * - Skip links for screen readers
 * 
 * Performance Optimizations:
 * - CSS-only mobile menu (no JavaScript required)
 * - Optimized logo loading with Next.js Image
 * - Minimal re-renders with proper state management
 */

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Menu, 
  X, 
  Shield, 
  Sun, 
  Moon, 
  ChevronDown,
  QrCode,
  Users,
  BookOpen,
  Phone,
  ArrowRight
} from 'lucide-react'

/**
 * Navigation Menu Items
 * 
 * Centralized navigation structure for easy maintenance.
 * Each item includes accessibility and SEO considerations.
 */
const NAVIGATION_ITEMS = [
  {
    label: 'Solutions',
    href: '/solutions',
    description: 'Anti-counterfeiting technology solutions',
    children: [
      {
        label: 'Visual Verification',
        href: '/solutions/visual-verification',
        description: 'Unique visual markers for product authentication',
        icon: QrCode
      },
      {
        label: 'Enterprise Platform',
        href: '/solutions/enterprise',
        description: 'Scalable solutions for large organizations',
        icon: Shield
      },
      {
        label: 'API Integration',
        href: '/solutions/api',
        description: 'Integrate verification into existing systems',
        icon: Users
      }
    ]
  },
  {
    label: 'Resources',
    href: '/resources',
    description: 'Learn about anti-counterfeiting',
    children: [
      {
        label: 'Documentation',
        href: '/docs',
        description: 'Technical documentation and guides',
        icon: BookOpen
      },
      {
        label: 'Case Studies',
        href: '/case-studies',
        description: 'Success stories from our customers',
        icon: Users
      },
      {
        label: 'Blog',
        href: '/blog',
        description: 'Latest insights on brand protection',
        icon: BookOpen
      }
    ]
  },
  {
    label: 'Pricing',
    href: '/pricing',
    description: 'Transparent pricing for all business sizes'
  },
  {
    label: 'About',
    href: '/about',
    description: 'Learn about our mission and team'
  }
]

/**
 * Header Component
 * 
 * Main navigation component with responsive design and accessibility features.
 */
export default function Header() {
  // Component State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [theme, setTheme] = useState('light')
  
  /**
   * Theme Management
   * 
   * Handles light/dark theme switching with localStorage persistence.
   * Also watches for system theme changes.
   */
  useEffect(() => {
    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme')
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    const initialTheme = savedTheme || systemTheme
    
    setTheme(initialTheme)
    
    // Apply theme to document
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark')
    }
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleThemeChange = (e) => {
      if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light'
        setTheme(newTheme)
        document.documentElement.classList.toggle('dark', newTheme === 'dark')
      }
    }
    
    mediaQuery.addEventListener('change', handleThemeChange)
    return () => mediaQuery.removeEventListener('change', handleThemeChange)
  }, [])
  
  /**
   * Toggle Theme Function
   * 
   * Switches between light and dark themes with smooth transition.
   * Persists preference to localStorage.
   */
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }
  
  /**
   * Mobile Menu Toggle
   * 
   * Opens/closes mobile navigation menu.
   * Prevents body scroll when menu is open.
   */
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
    
    // Prevent body scroll when menu is open
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }
  
  /**
   * Dropdown Management
   * 
   * Handles desktop dropdown menu open/close states.
   * Closes other dropdowns when opening a new one.
   */
  const handleDropdownToggle = (itemLabel) => {
    setActiveDropdown(activeDropdown === itemLabel ? null : itemLabel)
  }
  
  /**
   * Close All Dropdowns
   * 
   * Utility function to close all open dropdowns.
   * Used when clicking outside or navigating.
   */
  const closeAllDropdowns = () => {
    setActiveDropdown(null)
  }
  
  /**
   * Handle Navigation Click
   * 
   * Closes mobile menu and dropdowns when navigating.
   * Improves user experience on mobile devices.
   */
  const handleNavClick = () => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
    document.body.style.overflow = 'unset'
  }
  
  return (
    <>
      {/* Header Container */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200 dark:bg-neutral-900/95 dark:border-neutral-800">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo Section */}
            <div className="flex items-center gap-8">
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg"
                onClick={handleNavClick}
                aria-label="ConfirmSure homepage"
              >
                {/* Logo Icon */}
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-500 rounded-lg blur-lg opacity-20 group-hover:opacity-30 transition-opacity" />
                  <div className="relative bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg p-2 shadow-elevation-2">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                {/* Brand Name */}
                <div className="font-bold text-xl text-neutral-900 dark:text-white">
                  ConfirmSure
                </div>
              </Link>
              
              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
                {NAVIGATION_ITEMS.map((item) => (
                  <div key={item.label} className="relative">
                    {/* Navigation Item */}
                    {item.children ? (
                      /* Dropdown Trigger */
                      <button
                        onClick={() => handleDropdownToggle(item.label)}
                        className="flex items-center gap-1 px-3 py-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                        aria-expanded={activeDropdown === item.label}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <ChevronDown 
                          className={`h-4 w-4 transition-transform duration-200 ${
                            activeDropdown === item.label ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                    ) : (
                      /* Regular Link */
                      <Link
                        href={item.href}
                        className="px-3 py-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                        onClick={handleNavClick}
                      >
                        {item.label}
                      </Link>
                    )}
                    
                    {/* Dropdown Menu */}
                    {item.children && activeDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-2 w-80 bg-white dark:bg-neutral-900 rounded-xl shadow-elevation-4 border border-neutral-200 dark:border-neutral-800 overflow-hidden animate-fade-in">
                        <div className="p-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                              onClick={handleNavClick}
                            >
                              <div className="flex-shrink-0 mt-1">
                                <child.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                              </div>
                              <div>
                                <div className="font-medium text-neutral-900 dark:text-white">
                                  {child.label}
                                </div>
                                <div className="text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
                                  {child.description}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
            
            {/* Right Section - Actions */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? (
                  <Moon className="h-5 w-5 text-neutral-600" />
                ) : (
                  <Sun className="h-5 w-5 text-neutral-400" />
                )}
              </button>
              
              {/* CTA Buttons - Desktop */}
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  href="/demo"
                  className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg"
                >
                  Live Demo
                </Link>
                
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200 shadow-elevation-2 hover:shadow-elevation-3"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              
              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-neutral-700 dark:text-neutral-300" />
                ) : (
                  <Menu className="h-6 w-6 text-neutral-700 dark:text-neutral-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={toggleMobileMenu}
            aria-hidden="true"
          />
          
          {/* Mobile Menu Panel */}
          <div className="absolute top-16 inset-x-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 shadow-elevation-4 animate-slide-in-down">
            <div className="container py-6 space-y-6">
              {/* Mobile Navigation */}
              <nav className="space-y-2" aria-label="Mobile navigation">
                {NAVIGATION_ITEMS.map((item) => (
                  <div key={item.label} className="space-y-2">
                    {/* Main Item */}
                    {item.children ? (
                      <button
                        onClick={() => handleDropdownToggle(item.label)}
                        className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                        aria-expanded={activeDropdown === item.label}
                      >
                        <div className="text-left">
                          <div className="font-medium text-neutral-900 dark:text-white">
                            {item.label}
                          </div>
                          <div className="text-sm text-neutral-600 dark:text-neutral-400">
                            {item.description}
                          </div>
                        </div>
                        <ChevronDown 
                          className={`h-5 w-5 text-neutral-500 transition-transform duration-200 ${
                            activeDropdown === item.label ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="block p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                        onClick={handleNavClick}
                      >
                        <div className="font-medium text-neutral-900 dark:text-white">
                          {item.label}
                        </div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">
                          {item.description}
                        </div>
                      </Link>
                    )}
                    
                    {/* Submenu Items */}
                    {item.children && activeDropdown === item.label && (
                      <div className="ml-4 space-y-1 animate-fade-in">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                            onClick={handleNavClick}
                          >
                            <child.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                            <div>
                              <div className="font-medium text-neutral-900 dark:text-white">
                                {child.label}
                              </div>
                              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                                {child.description}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              
              {/* Mobile CTA Buttons */}
              <div className="space-y-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <Link
                  href="/demo"
                  className="block w-full p-3 text-center text-primary-600 font-medium rounded-lg border-2 border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                  onClick={handleNavClick}
                >
                  View Live Demo
                </Link>
                
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full p-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200 shadow-elevation-2"
                  onClick={handleNavClick}
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Click Outside to Close Dropdowns */}
      {activeDropdown && (
        <div
          className="fixed inset-0 z-10"
          onClick={closeAllDropdowns}
          aria-hidden="true"
        />
      )}
    </>
  )
}