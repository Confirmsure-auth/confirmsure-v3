/**
 * Product Demo Page Component
 * 
 * Interactive demonstration of the ConfirmSure verification process.
 * This page simulates the complete product authentication experience
 * that consumers would have when scanning a QR code on a real product.
 * 
 * User Journey:
 * 1. User scans QR code on physical product
 * 2. Lands on this verification page
 * 3. Views authentic factory photos
 * 4. Compares with physical product
 * 5. Receives verification status
 * 
 * Technical Implementation:
 * - Server-side rendering for SEO and performance
 * - Optimized image loading with Next.js Image
 * - Progressive enhancement for older browsers
 * - Accessibility features for screen readers
 * 
 * Business Logic:
 * - Builds consumer trust through transparency
 * - Educates about anti-counterfeiting
 * - Collects verification analytics
 * - Provides clear next steps
 */

'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  Shield, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Camera,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  Info,
  Share2,
  Download,
  QrCode,
  MapPin,
  Calendar,
  Package,
  Factory,
  Fingerprint,
  Eye,
  ThumbsUp,
  ThumbsDown,
  HelpCircle,
  ExternalLink
} from 'lucide-react'

/**
 * Mock Product Data
 * 
 * In production, this would be fetched from the database
 * based on the QR code parameter in the URL.
 */
const DEMO_PRODUCT = {
  id: 'DEMO-001',
  name: 'Premium Leather Handbag',
  brand: 'LuxuryBrand',
  model: 'Classic Collection 2024',
  color: 'Midnight Black',
  serialNumber: 'LB-2024-001234',
  manufacturingDate: '2024-01-15',
  factoryLocation: 'Milan, Italy',
  qrCode: 'QRDEMO001',
  
  // Visual markers for authentication
  markers: [
    {
      id: 1,
      type: 'hologram',
      position: 'Front bottom-right',
      description: 'Color-shifting holographic seal with brand logo'
    },
    {
      id: 2,
      type: 'stitching',
      position: 'Handle attachment',
      description: 'Unique double-cross stitching pattern in gold thread'
    },
    {
      id: 3,
      type: 'pattern',
      position: 'Interior lining',
      description: 'Micro-printed brand pattern visible under magnification'
    }
  ],
  
  // Factory photos showing authentic markers
  photos: [
    {
      id: 1,
      url: '/demo/product-front.jpg',
      caption: 'Front view showing holographic seal',
      markerHighlights: [
        { x: 75, y: 85, label: 'Holographic Seal' }
      ]
    },
    {
      id: 2,
      url: '/demo/product-handle.jpg',
      caption: 'Handle with signature stitching',
      markerHighlights: [
        { x: 50, y: 30, label: 'Double-Cross Stitch' }
      ]
    },
    {
      id: 3,
      url: '/demo/product-interior.jpg',
      caption: 'Interior showing micro-pattern',
      markerHighlights: [
        { x: 40, y: 60, label: 'Micro-Pattern' }
      ]
    },
    {
      id: 4,
      url: '/demo/product-side.jpg',
      caption: 'Side profile with dimensions',
      markerHighlights: []
    }
  ],
  
  // Verification statistics
  stats: {
    totalScans: 1247,
    successfulVerifications: 1245,
    failedVerifications: 2,
    lastVerified: '2024-01-20T14:30:00Z'
  }
}

/**
 * Product Demo Page Component
 * 
 * Complete product authentication experience with educational elements.
 */
export default function ProductDemoPage() {
  // Component State
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [verificationStatus, setVerificationStatus] = useState('pending') // pending, verified, failed
  const [showZoom, setShowZoom] = useState(false)
  const [userFeedback, setUserFeedback] = useState(null) // 'authentic', 'suspicious', null
  const [showHelp, setShowHelp] = useState(false)
  
  /**
   * Simulate Verification Process
   * 
   * In production, this would involve:
   * 1. Fetching product data from database
   * 2. Validating QR code authenticity
   * 3. Checking for suspicious patterns
   * 4. Recording verification attempt
   */
  useEffect(() => {
    // Simulate async verification
    const timer = setTimeout(() => {
      setVerificationStatus('verified')
    }, 2000)
    
    return () => clearTimeout(timer)
  }, [])
  
  /**
   * Handle Photo Navigation
   * 
   * Allows users to browse through factory photos
   * to compare with their physical product.
   */
  const navigatePhoto = (direction) => {
    const totalPhotos = DEMO_PRODUCT.photos.length
    if (direction === 'next') {
      setCurrentPhotoIndex((prev) => (prev + 1) % totalPhotos)
    } else {
      setCurrentPhotoIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos)
    }
  }
  
  /**
   * Handle User Feedback
   * 
   * Collects user's assessment of product authenticity.
   * This data helps improve the system and detect patterns.
   */
  const handleUserFeedback = (feedback) => {
    setUserFeedback(feedback)
    
    // In production: Send feedback to analytics
    console.log('User feedback:', feedback)
    
    // Show appropriate message
    if (feedback === 'suspicious') {
      alert('Thank you for reporting. Our team will investigate this product.')
    }
  }
  
  const currentPhoto = DEMO_PRODUCT.photos[currentPhotoIndex]
  
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header with Back Navigation */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-20">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowHelp(!showHelp)}
                className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                aria-label="Help"
              >
                <HelpCircle className="h-5 w-5 text-neutral-600" />
              </button>
              
              <button
                className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                aria-label="Share"
              >
                <Share2 className="h-5 w-5 text-neutral-600" />
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Help Overlay */}
      {showHelp && (
        <div className="fixed inset-0 bg-black/50 z-30 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900">How to Verify</h3>
              <button
                onClick={() => setShowHelp(false)}
                className="p-1 rounded-lg hover:bg-neutral-100"
              >
                <XCircle className="h-5 w-5 text-neutral-600" />
              </button>
            </div>
            
            <ol className="space-y-3 text-sm text-neutral-600">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold">1</span>
                <span>Compare the photos below with your physical product</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold">2</span>
                <span>Look for the highlighted security markers</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold">3</span>
                <span>Check that all markers match exactly</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-semibold">4</span>
                <span>Report if something looks suspicious</span>
              </li>
            </ol>
            
            <button
              onClick={() => setShowHelp(false)}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <main className="container py-8 space-y-8">
        {/* Verification Status Banner */}
        <div className={`
          rounded-xl p-6 transition-all duration-500
          ${verificationStatus === 'pending' ? 'bg-neutral-100 animate-pulse' : ''}
          ${verificationStatus === 'verified' ? 'bg-success-50 border border-success-200' : ''}
          ${verificationStatus === 'failed' ? 'bg-danger-50 border border-danger-200' : ''}
        `}>
          <div className="flex items-center gap-4">
            {/* Status Icon */}
            <div className="flex-shrink-0">
              {verificationStatus === 'pending' && (
                <div className="h-12 w-12 rounded-full bg-neutral-200 animate-pulse" />
              )}
              {verificationStatus === 'verified' && (
                <div className="h-12 w-12 rounded-full bg-success-100 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-success-600" />
                </div>
              )}
              {verificationStatus === 'failed' && (
                <div className="h-12 w-12 rounded-full bg-danger-100 flex items-center justify-center">
                  <XCircle className="h-8 w-8 text-danger-600" />
                </div>
              )}
            </div>
            
            {/* Status Message */}
            <div className="flex-1">
              {verificationStatus === 'pending' && (
                <>
                  <h2 className="text-lg font-semibold text-neutral-900">Verifying Product...</h2>
                  <p className="text-neutral-600">Please wait while we authenticate this product</p>
                </>
              )}
              {verificationStatus === 'verified' && (
                <>
                  <h2 className="text-lg font-semibold text-success-800">Authentic Product Verified</h2>
                  <p className="text-success-700">This product has been verified as genuine by ConfirmSure</p>
                </>
              )}
              {verificationStatus === 'failed' && (
                <>
                  <h2 className="text-lg font-semibold text-danger-800">Verification Failed</h2>
                  <p className="text-danger-700">This product could not be verified. Please contact support.</p>
                </>
              )}
            </div>
            
            {/* Trust Badge */}
            {verificationStatus === 'verified' && (
              <div className="flex-shrink-0">
                <div className="bg-white rounded-lg px-4 py-2 shadow-elevation-1">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary-600" />
                    <span className="text-sm font-medium text-neutral-900">ConfirmSure</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Product Information */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Product Details */}
          <div className="lg:col-span-1 space-y-6">
            {/* Product Info Card */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6 space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900">Product Details</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Package className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-neutral-600">Product</div>
                    <div className="font-medium text-neutral-900">{DEMO_PRODUCT.name}</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Fingerprint className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-neutral-600">Serial Number</div>
                    <div className="font-mono text-sm text-neutral-900">{DEMO_PRODUCT.serialNumber}</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-neutral-600">Manufacturing Date</div>
                    <div className="font-medium text-neutral-900">
                      {new Date(DEMO_PRODUCT.manufacturingDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Factory className="h-5 w-5 text-neutral-400 mt-0.5" />
                  <div>
                    <div className="text-sm text-neutral-600">Factory</div>
                    <div className="font-medium text-neutral-900">{DEMO_PRODUCT.factoryLocation}</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Security Markers Card */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6 space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900">Security Markers</h3>
              
              <div className="space-y-3">
                {DEMO_PRODUCT.markers.map((marker) => (
                  <div key={marker.id} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-semibold">
                      {marker.id}
                    </div>
                    <div>
                      <div className="font-medium text-neutral-900 text-sm">{marker.position}</div>
                      <div className="text-sm text-neutral-600">{marker.description}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-3 border-t border-neutral-200">
                <p className="text-xs text-neutral-500">
                  These markers are unique to authentic products and cannot be replicated.
                </p>
              </div>
            </div>
            
            {/* Verification Stats */}
            <div className="bg-neutral-50 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-neutral-600" />
                <span className="text-sm text-neutral-600">
                  Verified {DEMO_PRODUCT.stats.totalScans.toLocaleString()} times
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success-600" />
                <span className="text-sm text-neutral-600">
                  {((DEMO_PRODUCT.stats.successfulVerifications / DEMO_PRODUCT.stats.totalScans) * 100).toFixed(1)}% success rate
                </span>
              </div>
            </div>
          </div>
          
          {/* Right Column - Photo Gallery */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Photo Display */}
            <div className="bg-white rounded-xl shadow-elevation-2 overflow-hidden">
              {/* Photo Container */}
              <div className="relative aspect-[4/3] bg-neutral-100">
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <Camera className="h-16 w-16 text-neutral-400 mx-auto" />
                    <div>
                      <p className="font-medium text-neutral-700">Factory Photo {currentPhotoIndex + 1}</p>
                      <p className="text-sm text-neutral-600 mt-1">{currentPhoto.caption}</p>
                    </div>
                  </div>
                </div>
                
                {/* Marker Highlights */}
                {currentPhoto.markerHighlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="absolute animate-pulse"
                    style={{ left: `${highlight.x}%`, top: `${highlight.y}%` }}
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary-500 rounded-full blur-xl opacity-50" />
                      <div className="relative bg-white rounded-full p-2 shadow-elevation-2">
                        <div className="w-3 h-3 bg-primary-500 rounded-full" />
                      </div>
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <div className="bg-neutral-900 text-white text-xs px-2 py-1 rounded">
                          {highlight.label}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Navigation Buttons */}
                <button
                  onClick={() => navigatePhoto('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-elevation-2 hover:bg-white transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5 text-neutral-700" />
                </button>
                
                <button
                  onClick={() => navigatePhoto('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-elevation-2 hover:bg-white transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5 text-neutral-700" />
                </button>
                
                {/* Zoom Button */}
                <button
                  onClick={() => setShowZoom(true)}
                  className="absolute top-4 right-4 p-2 bg-white/90 rounded-full shadow-elevation-2 hover:bg-white transition-colors"
                  aria-label="Zoom photo"
                >
                  <ZoomIn className="h-5 w-5 text-neutral-700" />
                </button>
                
                {/* Photo Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <div className="bg-neutral-900/70 text-white text-sm px-3 py-1 rounded-full">
                    {currentPhotoIndex + 1} / {DEMO_PRODUCT.photos.length}
                  </div>
                </div>
              </div>
              
              {/* Photo Thumbnails */}
              <div className="p-4 border-t border-neutral-200">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                  {DEMO_PRODUCT.photos.map((photo, index) => (
                    <button
                      key={photo.id}
                      onClick={() => setCurrentPhotoIndex(index)}
                      className={`
                        flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all
                        ${index === currentPhotoIndex 
                          ? 'border-primary-500 shadow-elevation-2' 
                          : 'border-transparent hover:border-neutral-300'
                        }
                      `}
                    >
                      <div className="w-full h-full bg-neutral-200 flex items-center justify-center">
                        <Camera className="h-6 w-6 text-neutral-400" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* User Feedback Section */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                Does your product match these photos?
              </h3>
              
              <div className="flex gap-4">
                <button
                  onClick={() => handleUserFeedback('authentic')}
                  className={`
                    flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all
                    ${userFeedback === 'authentic' 
                      ? 'bg-success-50 border-success-500 text-success-700' 
                      : 'bg-white border-neutral-300 text-neutral-700 hover:border-success-500'
                    }
                  `}
                >
                  <ThumbsUp className="h-5 w-5" />
                  <span className="font-medium">Yes, it matches</span>
                </button>
                
                <button
                  onClick={() => handleUserFeedback('suspicious')}
                  className={`
                    flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all
                    ${userFeedback === 'suspicious' 
                      ? 'bg-danger-50 border-danger-500 text-danger-700' 
                      : 'bg-white border-neutral-300 text-neutral-700 hover:border-danger-500'
                    }
                  `}
                >
                  <ThumbsDown className="h-5 w-5" />
                  <span className="font-medium">No, it's different</span>
                </button>
              </div>
              
              {userFeedback && (
                <div className="mt-4 p-3 bg-neutral-50 rounded-lg">
                  <p className="text-sm text-neutral-600">
                    {userFeedback === 'authentic' 
                      ? 'Great! Your product is authentic. Thank you for verifying.'
                      : 'Thank you for reporting. Our security team has been notified.'}
                  </p>
                </div>
              )}
            </div>
            
            {/* Additional Actions */}
            <div className="flex gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white rounded-lg border border-neutral-300 hover:bg-neutral-50 transition-colors">
                <Download className="h-5 w-5 text-neutral-600" />
                <span className="font-medium text-neutral-700">Download Certificate</span>
              </button>
              
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white rounded-lg border border-neutral-300 hover:bg-neutral-50 transition-colors">
                <Share2 className="h-5 w-5 text-neutral-600" />
                <span className="font-medium text-neutral-700">Share Verification</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Educational Section */}
        <div className="bg-primary-50 rounded-xl p-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Shield className="h-12 w-12 text-primary-600 mx-auto" />
            <h3 className="text-2xl font-semibold text-neutral-900">
              Why Verification Matters
            </h3>
            <p className="text-neutral-700">
              Counterfeit products can be dangerous and of poor quality. By verifying authenticity, 
              you ensure you're getting the genuine product you paid for, with full warranty and 
              safety guarantees from the manufacturer.
            </p>
            <Link
              href="/learn-more"
              className="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              Learn more about anti-counterfeiting
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}