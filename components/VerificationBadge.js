/**
 * VerificationBadge Component
 * 
 * Status indicator component displaying product verification results.
 * Serves as a trust signal to communicate authenticity to consumers.
 * 
 * Design Psychology:
 * - Green indicates safety and authenticity (verified products)
 * - Red signals danger and alerts (counterfeit or failed verification)
 * - Yellow/amber suggests caution (suspicious activity, pending review)
 * - Clear iconography supports color-blind accessibility
 * 
 * Business Purpose:
 * - Builds consumer confidence in authentic products
 * - Provides immediate visual feedback on verification status
 * - Reduces cognitive load with consistent status representation
 * - Supports brand protection through clear authenticity signals
 * 
 * Accessibility Features:
 * - High contrast color combinations
 * - Icon + text + color redundancy
 * - Screen reader friendly labels
 * - Keyboard navigation support
 * - WCAG AA compliance
 */

import { 
  Shield, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Clock,
  Loader,
  HelpCircle,
  Eye,
  Ban,
  RefreshCw
} from 'lucide-react'

/**
 * Verification Status Definitions
 * 
 * Comprehensive status mapping with visual and behavioral properties.
 * Each status includes color psychology and user experience considerations.
 */
const VERIFICATION_STATUSES = {
  /**
   * VERIFIED - Product is authentic
   * Psychology: Green conveys safety, success, and trust
   * Usage: When all verification checks pass successfully
   */
  verified: {
    label: 'Verified Authentic',
    shortLabel: 'Verified',
    description: 'This product has been verified as genuine',
    icon: CheckCircle,
    colors: {
      bg: 'bg-success-50',
      border: 'border-success-200', 
      text: 'text-success-800',
      icon: 'text-success-600',
      darkBg: 'dark:bg-success-900/20',
      darkBorder: 'dark:border-success-800',
      darkText: 'dark:text-success-200',
      darkIcon: 'dark:text-success-400'
    },
    priority: 1, // Highest priority for display ordering
    trustLevel: 'high',
    actionable: false // No user action required
  },
  
  /**
   * FAILED - Verification failed, likely counterfeit
   * Psychology: Red signals danger, alerts, and urgency
   * Usage: When verification checks fail or product appears counterfeit
   */
  failed: {
    label: 'Verification Failed',
    shortLabel: 'Failed',
    description: 'This product could not be verified as authentic',
    icon: XCircle,
    colors: {
      bg: 'bg-danger-50',
      border: 'border-danger-200',
      text: 'text-danger-800',
      icon: 'text-danger-600',
      darkBg: 'dark:bg-danger-900/20',
      darkBorder: 'dark:border-danger-800',
      darkText: 'dark:text-danger-200',
      darkIcon: 'dark:text-danger-400'
    },
    priority: 2, // High priority, needs immediate attention
    trustLevel: 'low',
    actionable: true // User should report or avoid product
  },
  
  /**
   * SUSPICIOUS - Flagged for review, potential issues detected
   * Psychology: Yellow/amber suggests caution and attention needed
   * Usage: When automated systems detect anomalies requiring review
   */
  suspicious: {
    label: 'Under Review',
    shortLabel: 'Suspicious',
    description: 'This product has been flagged for manual review',
    icon: AlertTriangle,
    colors: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: 'text-yellow-600',
      darkBg: 'dark:bg-yellow-900/20',
      darkBorder: 'dark:border-yellow-800',
      darkText: 'dark:text-yellow-200',
      darkIcon: 'dark:text-yellow-400'
    },
    priority: 3, // Medium priority, needs investigation
    trustLevel: 'medium',
    actionable: true // User should exercise caution
  },
  
  /**
   * PENDING - Verification in progress
   * Psychology: Neutral gray indicates processing, patience needed
   * Usage: When verification is actively being processed
   */
  pending: {
    label: 'Verification Pending',
    shortLabel: 'Pending',
    description: 'Verification is currently in progress',
    icon: Clock,
    colors: {
      bg: 'bg-neutral-50',
      border: 'border-neutral-200',
      text: 'text-neutral-700',
      icon: 'text-neutral-500',
      darkBg: 'dark:bg-neutral-900/20',
      darkBorder: 'dark:border-neutral-700',
      darkText: 'dark:text-neutral-300',
      darkIcon: 'dark:text-neutral-500'
    },
    priority: 4, // Lower priority, temporary state
    trustLevel: 'unknown',
    actionable: false // User should wait
  },
  
  /**
   * PROCESSING - Active verification in progress
   * Psychology: Blue suggests processing, technical activity
   * Usage: During real-time verification API calls
   */
  processing: {
    label: 'Processing...',
    shortLabel: 'Processing',
    description: 'Please wait while we verify this product',
    icon: Loader,
    colors: {
      bg: 'bg-primary-50',
      border: 'border-primary-200',
      text: 'text-primary-800',
      icon: 'text-primary-600',
      darkBg: 'dark:bg-primary-900/20',
      darkBorder: 'dark:border-primary-800',
      darkText: 'dark:text-primary-200',
      darkIcon: 'dark:text-primary-400'
    },
    priority: 5, // Temporary state, will change
    trustLevel: 'unknown',
    actionable: false,
    animated: true // Icon should animate
  },
  
  /**
   * EXPIRED - Verification period has ended
   * Psychology: Muted colors suggest outdated, needs refresh
   * Usage: When product verification data is too old to trust
   */
  expired: {
    label: 'Verification Expired',
    shortLabel: 'Expired',
    description: 'Product verification has expired and needs renewal',
    icon: RefreshCw,
    colors: {
      bg: 'bg-neutral-100',
      border: 'border-neutral-300',
      text: 'text-neutral-600',
      icon: 'text-neutral-500',
      darkBg: 'dark:bg-neutral-800',
      darkBorder: 'dark:border-neutral-600',
      darkText: 'dark:text-neutral-400',
      darkIcon: 'dark:text-neutral-500'
    },
    priority: 6, // Low priority, not critical
    trustLevel: 'unknown',
    actionable: true // User can retry verification
  },
  
  /**
   * UNKNOWN - Status cannot be determined
   * Psychology: Neutral indicates lack of information
   * Usage: When verification service is unavailable or data is missing
   */
  unknown: {
    label: 'Status Unknown',
    shortLabel: 'Unknown',
    description: 'Verification status could not be determined',
    icon: HelpCircle,
    colors: {
      bg: 'bg-neutral-50',
      border: 'border-neutral-300',
      text: 'text-neutral-600',
      icon: 'text-neutral-500',
      darkBg: 'dark:bg-neutral-900/20',
      darkBorder: 'dark:border-neutral-700',
      darkText: 'dark:text-neutral-400',
      darkIcon: 'dark:text-neutral-500'
    },
    priority: 7, // Lowest priority
    trustLevel: 'unknown',
    actionable: true // User can retry
  }
}

/**
 * Badge Size Variants
 * 
 * Different sizes for various UI contexts.
 */
const SIZE_VARIANTS = {
  small: {
    container: 'px-2 py-1 text-xs',
    icon: 'h-3 w-3',
    gap: 'gap-1'
  },
  medium: {
    container: 'px-3 py-1.5 text-sm',
    icon: 'h-4 w-4', 
    gap: 'gap-2'
  },
  large: {
    container: 'px-4 py-2 text-base',
    icon: 'h-5 w-5',
    gap: 'gap-2'
  }
}

/**
 * VerificationBadge Component
 * 
 * Displays verification status with appropriate colors, icons, and messaging.
 * 
 * @param {Object} props - Component props
 * @param {'verified'|'failed'|'suspicious'|'pending'|'processing'|'expired'|'unknown'} props.status - Verification status
 * @param {'small'|'medium'|'large'} props.size - Badge size variant
 * @param {boolean} props.showIcon - Whether to display status icon
 * @param {boolean} props.showLabel - Whether to display status label
 * @param {boolean} props.useShortLabel - Use abbreviated label text
 * @param {boolean} props.showTooltip - Show detailed description on hover
 * @param {Function} props.onClick - Callback when badge is clicked
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.customColors - Override default color scheme
 * @param {boolean} props.interactive - Whether badge responds to hover/click
 */
export default function VerificationBadge({
  status = 'unknown',
  size = 'medium',
  showIcon = true,
  showLabel = true, 
  useShortLabel = false,
  showTooltip = false,
  onClick,
  className = '',
  customColors,
  interactive = false,
  ...props
}) {
  // Get status configuration
  const statusConfig = VERIFICATION_STATUSES[status] || VERIFICATION_STATUSES.unknown
  const sizeConfig = SIZE_VARIANTS[size]
  const StatusIcon = statusConfig.icon
  
  // Use custom colors if provided, otherwise use defaults
  const colors = customColors || statusConfig.colors
  
  // Determine label to display
  const displayLabel = useShortLabel ? statusConfig.shortLabel : statusConfig.label
  
  /**
   * Handle Badge Click
   * 
   * Execute callback if provided and badge is interactive.
   */
  const handleClick = () => {
    if (interactive && onClick) {
      onClick(status, statusConfig)
    }
  }
  
  /**
   * Handle Keyboard Events
   * 
   * Support keyboard interaction for accessibility.
   */
  const handleKeyDown = (e) => {
    if (interactive && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      handleClick()
    }
  }
  
  // Construct CSS classes
  const badgeClasses = [
    // Base styles
    'inline-flex items-center rounded-full font-medium border transition-all duration-200',
    
    // Size variant
    sizeConfig.container,
    sizeConfig.gap,
    
    // Colors
    colors.bg,
    colors.border,
    colors.text,
    colors.darkBg,
    colors.darkBorder,
    colors.darkText,
    
    // Interactive states
    interactive && 'cursor-pointer hover:shadow-elevation-1 focus:outline-none focus:ring-2 focus:ring-offset-2',
    interactive && status === 'verified' && 'hover:bg-success-100 focus:ring-success-500',
    interactive && status === 'failed' && 'hover:bg-danger-100 focus:ring-danger-500',
    interactive && status === 'suspicious' && 'hover:bg-yellow-100 focus:ring-yellow-500',
    interactive && status === 'processing' && 'hover:bg-primary-100 focus:ring-primary-500',
    
    // Custom classes
    className
  ].filter(Boolean).join(' ')
  
  const iconClasses = [
    sizeConfig.icon,
    colors.icon,
    colors.darkIcon,
    statusConfig.animated && 'animate-spin'
  ].filter(Boolean).join(' ')
  
  return (
    <span
      className={badgeClasses}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={`Verification status: ${statusConfig.description}`}
      title={showTooltip ? statusConfig.description : undefined}
      {...props}
    >
      {/* Status Icon */}
      {showIcon && (
        <StatusIcon 
          className={iconClasses}
          aria-hidden="true" 
        />
      )}
      
      {/* Status Label */}
      {showLabel && (
        <span className="font-medium">
          {displayLabel}
        </span>
      )}
      
      {/* Screen Reader Only Description */}
      <span className="sr-only">
        {statusConfig.description}
      </span>
    </span>
  )
}

/**
 * VerificationBadge Utility Functions
 * 
 * Helper functions for working with verification badges.
 */

/**
 * Get Trust Level
 * 
 * Returns the trust level for a given status.
 */
export const getTrustLevel = (status) => {
  const statusConfig = VERIFICATION_STATUSES[status]
  return statusConfig ? statusConfig.trustLevel : 'unknown'
}

/**
 * Is Status Actionable
 * 
 * Determines if a status requires user action.
 */
export const isActionable = (status) => {
  const statusConfig = VERIFICATION_STATUSES[status]
  return statusConfig ? statusConfig.actionable : false
}

/**
 * Get Status Priority
 * 
 * Returns priority level for sorting/display ordering.
 */
export const getStatusPriority = (status) => {
  const statusConfig = VERIFICATION_STATUSES[status]
  return statusConfig ? statusConfig.priority : 999
}

/**
 * Get All Statuses
 * 
 * Returns all available status options for forms/dropdowns.
 */
export const getAllStatuses = () => {
  return Object.keys(VERIFICATION_STATUSES).map(key => ({
    value: key,
    label: VERIFICATION_STATUSES[key].label,
    priority: VERIFICATION_STATUSES[key].priority
  })).sort((a, b) => a.priority - b.priority)
}

/**
 * Batch Badge Component
 * 
 * Displays multiple verification badges for complex verification scenarios.
 */
export function VerificationBadgeGroup({ 
  statuses = [], 
  maxDisplay = 3,
  size = 'small',
  className = ''
}) {
  // Sort statuses by priority
  const sortedStatuses = statuses
    .map(status => ({
      status,
      priority: getStatusPriority(status)
    }))
    .sort((a, b) => a.priority - b.priority)
    .slice(0, maxDisplay)
    .map(item => item.status)
  
  const remainingCount = Math.max(0, statuses.length - maxDisplay)
  
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {sortedStatuses.map((status, index) => (
        <VerificationBadge
          key={`${status}-${index}`}
          status={status}
          size={size}
          useShortLabel={true}
          showTooltip={true}
        />
      ))}
      
      {remainingCount > 0 && (
        <span className="text-xs text-neutral-500 px-2">
          +{remainingCount} more
        </span>
      )}
    </div>
  )
}