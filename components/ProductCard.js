/**
 * ProductCard Component
 * 
 * Reusable card component for displaying product information in a consistent 
 * format across the application. Used in product listings, search results,
 * and admin dashboards.
 * 
 * Design Principles:
 * - Consistent visual hierarchy for easy scanning
 * - Clear status indicators for quick assessment
 * - Hover effects for interactive feedback
 * - Responsive design for all device sizes
 * - Accessibility-first approach
 * 
 * Business Logic:
 * - Shows verification status prominently
 * - Displays key product information efficiently
 * - Provides quick actions (view, verify, report)
 * - Supports different card sizes and layouts
 * - Includes trust signals and badges
 * 
 * Performance Optimizations:
 * - Lazy loading for images
 * - Optimized re-renders with React.memo
 * - Efficient hover state management
 * - Minimal DOM updates
 */

'use client'

import { useState, memo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Shield, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  QrCode,
  Calendar,
  MapPin,
  Package,
  Fingerprint,
  Eye,
  ExternalLink,
  MoreVertical,
  Download,
  Share2,
  Flag,
  Loader,
  Clock
} from 'lucide-react'

/**
 * Verification Status Configuration
 * 
 * Defines the visual appearance for different verification states.
 * This creates consistent status representation across the application.
 */
const VERIFICATION_STATUS = {
  verified: {
    label: 'Verified Authentic',
    icon: CheckCircle,
    bgColor: 'bg-success-50',
    borderColor: 'border-success-200',
    textColor: 'text-success-800',
    iconColor: 'text-success-600',
    description: 'Product verified as authentic'
  },
  failed: {
    label: 'Verification Failed',
    icon: XCircle,
    bgColor: 'bg-danger-50',
    borderColor: 'border-danger-200',
    textColor: 'text-danger-800',
    iconColor: 'text-danger-600',
    description: 'Product could not be verified'
  },
  suspicious: {
    label: 'Suspicious Activity',
    icon: AlertTriangle,
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    textColor: 'text-yellow-800',
    iconColor: 'text-yellow-600',
    description: 'Product flagged for review'
  },
  pending: {
    label: 'Verification Pending',
    icon: Clock,
    bgColor: 'bg-neutral-50',
    borderColor: 'border-neutral-200',
    textColor: 'text-neutral-800',
    iconColor: 'text-neutral-600',
    description: 'Awaiting verification'
  },
  expired: {
    label: 'Verification Expired',
    icon: AlertTriangle,
    bgColor: 'bg-neutral-50',
    borderColor: 'border-neutral-300',
    textColor: 'text-neutral-600',
    iconColor: 'text-neutral-500',
    description: 'Verification period has expired'
  }
}

/**
 * Card Size Variants
 * 
 * Different card layouts for various use cases.
 */
const CARD_SIZES = {
  small: 'p-4',
  medium: 'p-6',
  large: 'p-8'
}

/**
 * ProductCard Component
 * 
 * Displays product information with verification status and actions.
 * 
 * @param {Object} props - Component props
 * @param {Object} props.product - Product data object
 * @param {string} props.size - Card size variant ('small', 'medium', 'large')
 * @param {boolean} props.showDetails - Whether to show extended details
 * @param {boolean} props.showActions - Whether to show action buttons
 * @param {Function} props.onStatusChange - Callback when status changes
 * @param {Function} props.onReport - Callback when product is reported
 * @param {string} props.className - Additional CSS classes
 */
const ProductCard = memo(function ProductCard({
  product,
  size = 'medium',
  showDetails = true,
  showActions = true,
  onStatusChange,
  onReport,
  className = ''
}) {
  // Component State
  const [isImageLoading, setIsImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  
  // Validation: Ensure product object exists
  if (!product) {
    console.warn('ProductCard: product prop is required')
    return null
  }
  
  // Extract product data with defaults
  const {
    id,
    name,
    brand = 'Unknown Brand',
    model = '',
    serialNumber = '',
    qrCode = '',
    status = 'pending',
    thumbnailUrl = '',
    manufacturingDate = '',
    factoryLocation = '',
    verificationCount = 0,
    lastVerified = '',
    riskScore = 0
  } = product
  
  // Get status configuration
  const statusConfig = VERIFICATION_STATUS[status] || VERIFICATION_STATUS.pending
  const StatusIcon = statusConfig.icon
  
  /**
   * Handle Image Loading States
   * 
   * Manage loading and error states for product images.
   */
  const handleImageLoad = () => {
    setIsImageLoading(false)
  }
  
  const handleImageError = () => {
    setIsImageLoading(false)
    setImageError(true)
  }
  
  /**
   * Handle Card Actions
   * 
   * Various actions users can perform on products.
   */
  const handleVerify = (e) => {
    e.preventDefault()
    // In production: Navigate to verification page
    window.open(`/product/${qrCode}`, '_blank')
  }
  
  const handleShare = async (e) => {
    e.preventDefault()
    
    if (navigator.share) {
      // Use native sharing if available
      try {
        await navigator.share({
          title: `${brand} ${name}`,
          text: 'Verify this product with ConfirmSure',
          url: `${window.location.origin}/product/${qrCode}`
        })
      } catch (err) {
        // User cancelled sharing
        console.log('Sharing cancelled')
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(`${window.location.origin}/product/${qrCode}`)
        // Show toast notification (would need toast provider)
        console.log('Link copied to clipboard')
      } catch (err) {
        console.error('Failed to copy link')
      }
    }
  }
  
  const handleDownload = (e) => {
    e.preventDefault()
    // Generate and download verification certificate
    console.log('Downloading certificate for product:', id)
  }
  
  const handleReport = (e) => {
    e.preventDefault()
    onReport?.(product)
    setShowDropdown(false)
  }
  
  /**
   * Format Date Helper
   * 
   * Format dates for consistent display.
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch (err) {
      return 'Invalid date'
    }
  }
  
  /**
   * Calculate Risk Level
   * 
   * Convert numeric risk score to human-readable level.
   */
  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'High', color: 'text-danger-600' }
    if (score >= 50) return { level: 'Medium', color: 'text-yellow-600' }
    return { level: 'Low', color: 'text-success-600' }
  }
  
  const riskLevel = getRiskLevel(riskScore)
  
  return (
    <div
      className={`
        bg-white rounded-xl shadow-elevation-2 border border-neutral-200 
        hover:shadow-elevation-3 hover:border-neutral-300 
        transition-all duration-300 group relative
        ${CARD_SIZES[size]} ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        setShowDropdown(false)
      }}
    >
      {/* Card Content */}
      <div className="space-y-4">
        {/* Header Section */}
        <div className="flex items-start justify-between">
          {/* Product Image */}
          <div className="relative">
            <div className="w-16 h-16 bg-neutral-100 rounded-lg overflow-hidden">
              {isImageLoading && (
                <div className="w-full h-full flex items-center justify-center">
                  <Loader className="h-6 w-6 text-neutral-400 animate-spin" />
                </div>
              )}
              
              {imageError ? (
                <div className="w-full h-full flex items-center justify-center bg-neutral-100">
                  <Package className="h-8 w-8 text-neutral-400" />
                </div>
              ) : (
                <Image
                  src={thumbnailUrl || '/placeholder-product.jpg'}
                  alt={`${brand} ${name}`}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                  onLoad={handleImageLoad}
                  onError={handleImageError}
                />
              )}
            </div>
            
            {/* Status Badge */}
            <div className="absolute -top-2 -right-2">
              <div className={`
                w-6 h-6 rounded-full border-2 border-white shadow-elevation-2 
                flex items-center justify-center
                ${statusConfig.bgColor}
              `}>
                <StatusIcon className={`h-3 w-3 ${statusConfig.iconColor}`} />
              </div>
            </div>
          </div>
          
          {/* Actions Dropdown */}
          {showActions && (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className={`
                  p-1 rounded-lg hover:bg-neutral-100 transition-colors
                  ${isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                `}
                aria-label="Product actions"
              >
                <MoreVertical className="h-4 w-4 text-neutral-600" />
              </button>
              
              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-elevation-4 border border-neutral-200 py-1 z-10">
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  >
                    <Share2 className="h-4 w-4" />
                    Share Product
                  </button>
                  
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    Download Certificate
                  </button>
                  
                  <hr className="my-1" />
                  
                  <button
                    onClick={handleReport}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-danger-600 hover:bg-danger-50 transition-colors"
                  >
                    <Flag className="h-4 w-4" />
                    Report Suspicious
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Product Information */}
        <div className="space-y-2">
          {/* Title */}
          <div>
            <h3 className="font-semibold text-neutral-900 line-clamp-1">
              {brand} {name}
            </h3>
            {model && (
              <p className="text-sm text-neutral-600 line-clamp-1">{model}</p>
            )}
          </div>
          
          {/* Status */}
          <div className={`
            inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium
            ${statusConfig.bgColor} ${statusConfig.borderColor} ${statusConfig.textColor}
          `}>
            <StatusIcon className={`h-3 w-3 ${statusConfig.iconColor}`} />
            {statusConfig.label}
          </div>
          
          {/* Extended Details */}
          {showDetails && (
            <div className="space-y-2 pt-2 border-t border-neutral-100">
              {/* Serial Number */}
              {serialNumber && (
                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <Fingerprint className="h-3 w-3 flex-shrink-0" />
                  <span className="font-mono truncate">{serialNumber}</span>
                </div>
              )}
              
              {/* Manufacturing Date */}
              {manufacturingDate && (
                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <Calendar className="h-3 w-3 flex-shrink-0" />
                  <span>Made {formatDate(manufacturingDate)}</span>
                </div>
              )}
              
              {/* Factory Location */}
              {factoryLocation && (
                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{factoryLocation}</span>
                </div>
              )}
              
              {/* Verification Stats */}
              {verificationCount > 0 && (
                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <Eye className="h-3 w-3 flex-shrink-0" />
                  <span>Verified {verificationCount.toLocaleString()} times</span>
                </div>
              )}
              
              {/* Risk Score */}
              {riskScore > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <AlertTriangle className={`h-3 w-3 flex-shrink-0 ${riskLevel.color}`} />
                  <span className={riskLevel.color}>
                    Risk: {riskLevel.level} ({riskScore}%)
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Action Buttons */}
        {showActions && (
          <div className="flex gap-2 pt-2">
            <Link
              href={`/product/${qrCode}`}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <Shield className="h-4 w-4" />
              Verify
            </Link>
            
            <button
              onClick={handleVerify}
              className="px-3 py-2 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2"
              aria-label="Open verification in new tab"
            >
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
      
      {/* QR Code Overlay (appears on hover) */}
      {qrCode && isHovered && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white p-2 rounded-lg shadow-elevation-2 border border-neutral-200">
            <QrCode className="h-6 w-6 text-neutral-600" />
          </div>
        </div>
      )}
    </div>
  )
})

// Display name for debugging
ProductCard.displayName = 'ProductCard'

export default ProductCard