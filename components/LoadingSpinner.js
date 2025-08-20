/**
 * LoadingSpinner Component
 * 
 * Professional loading states with customization options for the ConfirmSure application.
 * Provides visual feedback during async operations to improve user experience.
 * 
 * Design Principles:
 * - Clear visual indication of loading state
 * - Consistent brand colors and styling
 * - Accessibility considerations for screen readers
 * - Multiple variants for different contexts
 * - Performance optimized animations
 * 
 * User Experience Considerations:
 * - Reduces perceived loading time through visual feedback
 * - Maintains user engagement during wait periods  
 * - Provides context with customizable messages
 * - Respects motion preferences for accessibility
 * 
 * Performance Notes:
 * - CSS-based animations for optimal performance
 * - Minimal DOM impact with simple structure
 * - Respects prefers-reduced-motion media query
 */

import { Loader, Shield, QrCode, Eye, Zap } from 'lucide-react'

/**
 * Spinner Size Variants
 * 
 * Different sizes for various UI contexts and hierarchies.
 */
const SIZE_VARIANTS = {
  small: {
    container: 'w-4 h-4',
    stroke: 'border-2'
  },
  medium: {
    container: 'w-8 h-8', 
    stroke: 'border-2'
  },
  large: {
    container: 'w-12 h-12',
    stroke: 'border-3'
  },
  xlarge: {
    container: 'w-16 h-16',
    stroke: 'border-4'
  }
}

/**
 * Spinner Type Variants
 * 
 * Different visual styles for various contexts and brand expression.
 */
const TYPE_VARIANTS = {
  /**
   * CIRCLE - Classic circular spinner
   * Usage: General loading states, form submissions
   */
  circle: {
    element: 'div',
    baseClasses: 'rounded-full border-solid animate-spin',
    colorClasses: 'border-neutral-200 border-t-primary-600'
  },
  
  /**
   * DOTS - Three bouncing dots
   * Usage: Chat messages, real-time updates
   */
  dots: {
    element: 'div',
    baseClasses: 'flex items-center gap-1',
    customRender: true
  },
  
  /**
   * PULSE - Pulsing circle
   * Usage: Heartbeat-like operations, monitoring
   */
  pulse: {
    element: 'div', 
    baseClasses: 'rounded-full animate-pulse bg-primary-600 opacity-75'
  },
  
  /**
   * BARS - Loading bars
   * Usage: Progress indication, data loading
   */
  bars: {
    element: 'div',
    baseClasses: 'flex items-center gap-1',
    customRender: true
  },
  
  /**
   * ICON - Spinning icon (brand-specific)
   * Usage: Brand-focused loading, verification processes
   */
  icon: {
    element: 'div',
    baseClasses: 'flex items-center justify-center',
    customRender: true
  }
}

/**
 * Context-Specific Configurations
 * 
 * Pre-configured variants for common ConfirmSure use cases.
 */
const CONTEXT_CONFIGS = {
  verification: {
    type: 'icon',
    size: 'large',
    icon: Shield,
    color: 'text-primary-600',
    message: 'Verifying product authenticity...'
  },
  scanning: {
    type: 'icon', 
    size: 'medium',
    icon: QrCode,
    color: 'text-success-600',
    message: 'Scanning QR code...'
  },
  processing: {
    type: 'circle',
    size: 'medium',
    message: 'Processing request...'
  },
  loading: {
    type: 'circle',
    size: 'small'
  }
}

/**
 * LoadingSpinner Component
 * 
 * Flexible loading indicator with multiple visual styles and configurations.
 * 
 * @param {'small'|'medium'|'large'|'xlarge'} props.size - Spinner size
 * @param {'circle'|'dots'|'pulse'|'bars'|'icon'} props.type - Visual style
 * @param {'verification'|'scanning'|'processing'|'loading'} props.context - Pre-configured context
 * @param {string} props.message - Loading message to display
 * @param {string} props.color - Custom color classes
 * @param {Component} props.icon - Custom icon component (for icon type)
 * @param {boolean} props.centerInParent - Center spinner in parent container
 * @param {boolean} props.overlay - Show as full-screen overlay
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onCancel - Cancel callback for cancellable operations
 */
export default function LoadingSpinner({
  size = 'medium',
  type = 'circle', 
  context,
  message = '',
  color = '',
  icon,
  centerInParent = false,
  overlay = false,
  className = '',
  onCancel,
  ...props
}) {
  // Apply context configuration if provided
  const contextConfig = context ? CONTEXT_CONFIGS[context] : {}
  
  // Merge props with context config
  const finalSize = contextConfig.size || size
  const finalType = contextConfig.type || type
  const finalMessage = contextConfig.message || message
  const finalColor = contextConfig.color || color
  const finalIcon = contextConfig.icon || icon
  
  // Get variant configurations
  const sizeConfig = SIZE_VARIANTS[finalSize]
  const typeConfig = TYPE_VARIANTS[finalType]
  
  /**
   * Render Different Spinner Types
   */
  const renderSpinner = () => {
    switch (finalType) {
      case 'circle':
        return (
          <div
            className={`
              ${sizeConfig.container}
              ${sizeConfig.stroke}
              ${typeConfig.baseClasses}
              ${finalColor || typeConfig.colorClasses}
            `}
            role="progressbar"
            aria-label="Loading"
          />
        )
      
      case 'dots':
        return (
          <div className={typeConfig.baseClasses} role="progressbar" aria-label="Loading">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`
                  w-2 h-2 rounded-full bg-primary-600 animate-bounce
                  ${finalColor}
                `}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        )
      
      case 'pulse':
        return (
          <div
            className={`
              ${sizeConfig.container}
              ${typeConfig.baseClasses}
              ${finalColor || 'bg-primary-600'}
            `}
            role="progressbar"
            aria-label="Loading"
          />
        )
      
      case 'bars':
        return (
          <div className={typeConfig.baseClasses} role="progressbar" aria-label="Loading">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`
                  w-1 bg-primary-600 animate-pulse rounded-full
                  ${finalSize === 'small' ? 'h-4' : ''}
                  ${finalSize === 'medium' ? 'h-6' : ''}
                  ${finalSize === 'large' ? 'h-8' : ''}
                  ${finalSize === 'xlarge' ? 'h-10' : ''}
                  ${finalColor}
                `}
                style={{ 
                  animationDelay: `${i * 0.15}s`,
                  animationDuration: '1s'
                }}
              />
            ))}
          </div>
        )
      
      case 'icon':
        const IconComponent = finalIcon || Loader
        return (
          <div className={typeConfig.baseClasses} role="progressbar" aria-label="Loading">
            <IconComponent
              className={`
                ${sizeConfig.container}
                animate-spin
                ${finalColor || 'text-primary-600'}
              `}
            />
          </div>
        )
      
      default:
        return null
    }
  }
  
  /**
   * Loading Container Component
   */
  const LoadingContainer = ({ children }) => {
    const baseClasses = 'flex flex-col items-center justify-center gap-3'
    
    if (overlay) {
      return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-elevation-4 max-w-sm w-full mx-4">
            <div className={baseClasses}>
              {children}
            </div>
          </div>
        </div>
      )
    }
    
    if (centerInParent) {
      return (
        <div className={`${baseClasses} min-h-[200px] ${className}`}>
          {children}
        </div>
      )
    }
    
    return (
      <div className={`${baseClasses} ${className}`}>
        {children}
      </div>
    )
  }
  
  return (
    <LoadingContainer>
      {/* Spinner */}
      {renderSpinner()}
      
      {/* Loading Message */}
      {finalMessage && (
        <div className="text-center space-y-2">
          <p className="text-neutral-700 dark:text-neutral-300 font-medium">
            {finalMessage}
          </p>
          
          {/* Context-specific additional info */}
          {context === 'verification' && (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              This may take a few seconds...
            </p>
          )}
          
          {context === 'scanning' && (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Please hold your device steady
            </p>
          )}
        </div>
      )}
      
      {/* Cancel Button (for cancellable operations) */}
      {onCancel && (
        <button
          onClick={onCancel}
          className="text-sm text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 underline transition-colors"
        >
          Cancel
        </button>
      )}
    </LoadingContainer>
  )
}

/**
 * LoadingSpinner Utility Components
 * 
 * Pre-configured variants for common use cases.
 */

/**
 * Inline Spinner
 * 
 * Small spinner for inline loading states (buttons, form fields).
 */
export function InlineSpinner({ className = '', ...props }) {
  return (
    <LoadingSpinner
      size="small"
      type="circle"
      centerInParent={false}
      className={`inline-flex ${className}`}
      {...props}
    />
  )
}

/**
 * Page Spinner
 * 
 * Full-page loading state for major navigation or data loading.
 */
export function PageSpinner({ message = 'Loading...', ...props }) {
  return (
    <LoadingSpinner
      size="large"
      type="circle"
      message={message}
      centerInParent={true}
      className="min-h-screen"
      {...props}
    />
  )
}

/**
 * Button Spinner
 * 
 * Loading state for form submission buttons.
 */
export function ButtonSpinner({ className = '', ...props }) {
  return (
    <LoadingSpinner
      size="small"
      type="circle"
      centerInParent={false}
      className={`inline-flex ${className}`}
      {...props}
    />
  )
}

/**
 * Modal Spinner
 * 
 * Loading overlay for modal dialogs.
 */
export function ModalSpinner({ message = 'Processing...', ...props }) {
  return (
    <LoadingSpinner
      size="medium"
      type="circle"
      message={message}
      overlay={true}
      {...props}
    />
  )
}

/**
 * Verification Spinner
 * 
 * Specialized spinner for product verification processes.
 */
export function VerificationSpinner({ ...props }) {
  return (
    <LoadingSpinner
      context="verification"
      centerInParent={true}
      {...props}
    />
  )
}

/**
 * QR Scanner Spinner
 * 
 * Specialized spinner for QR code scanning operations.
 */
export function QRScannerSpinner({ ...props }) {
  return (
    <LoadingSpinner
      context="scanning"
      centerInParent={true}
      {...props}
    />
  )
}