/**
 * ConfirmSure Type Definitions
 * 
 * Centralized type definitions for the entire application.
 * This provides type safety and better developer experience.
 * 
 * Organization:
 * - Product types
 * - Verification types
 * - User interface types
 * - API response types
 * - Component prop types
 */

/**
 * Product Related Types
 */
export interface Product {
  id: string
  name: string
  brand: string
  model?: string
  color?: string
  serialNumber: string
  qrCode: string
  status: VerificationStatus
  thumbnailUrl?: string
  manufacturingDate: string
  factoryLocation: string
  verificationCount: number
  lastVerified?: string
  riskScore: number
  markers: VisualMarker[]
  photos: ProductPhoto[]
  stats: VerificationStats
}

export interface VisualMarker {
  id: number
  type: 'hologram' | 'stitching' | 'pattern' | 'watermark' | 'texture'
  position: string
  description: string
  x?: number
  y?: number
  label?: string
}

export interface ProductPhoto {
  id: number
  url: string
  thumbnailUrl?: string
  caption: string
  filename?: string
  markerHighlights: MarkerHighlight[]
  markers?: VisualMarker[]
}

export interface MarkerHighlight {
  x: number
  y: number
  label: string
  description?: string
}

export interface VerificationStats {
  totalScans: number
  successfulVerifications: number
  failedVerifications: number
  lastVerified: string
}

/**
 * Verification Status Types
 */
export type VerificationStatus = 
  | 'verified' 
  | 'failed' 
  | 'suspicious' 
  | 'pending' 
  | 'processing' 
  | 'expired' 
  | 'unknown'

export interface VerificationResult {
  status: VerificationStatus
  confidence: number
  timestamp: string
  factors: VerificationFactor[]
  warnings?: string[]
  recommendations?: string[]
}

export interface VerificationFactor {
  name: string
  status: 'pass' | 'fail' | 'warning'
  description: string
  weight: number
}

/**
 * User and Authentication Types
 */
export interface User {
  id: string
  email: string
  name?: string
  role: UserRole
  avatar?: string
  createdAt: string
  lastLoginAt?: string
  isEmailVerified: boolean
}

export type UserRole = 'consumer' | 'manufacturer' | 'admin' | 'moderator'

export interface AuthSession {
  user: User
  accessToken: string
  refreshToken: string
  expiresAt: string
}

/**
 * API Response Types
 */
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: ApiError
  meta?: ResponseMeta
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, any>
  timestamp: string
}

export interface ResponseMeta {
  total?: number
  page?: number
  limit?: number
  hasMore?: boolean
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: ResponseMeta & {
    total: number
    page: number
    limit: number
    hasMore: boolean
  }
}

/**
 * Component Prop Types
 */
export interface ComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface ProductCardProps extends ComponentProps {
  product: Product
  size?: 'small' | 'medium' | 'large'
  showDetails?: boolean
  showActions?: boolean
  onStatusChange?: (product: Product, newStatus: VerificationStatus) => void
  onReport?: (product: Product) => void
}

export interface VerificationBadgeProps extends ComponentProps {
  status: VerificationStatus
  size?: 'small' | 'medium' | 'large'
  showIcon?: boolean
  showLabel?: boolean
  useShortLabel?: boolean
  showTooltip?: boolean
  onClick?: (status: VerificationStatus, config: any) => void
  customColors?: Record<string, string>
  interactive?: boolean
}

export interface ImageGalleryProps extends ComponentProps {
  images: ProductPhoto[]
  initialIndex?: number
  onImageChange?: (index: number, image: ProductPhoto) => void
  onMarkerClick?: (marker: VisualMarker) => void
  showMarkers?: boolean
  autoPlay?: boolean
  autoPlayInterval?: number
  showThumbnails?: boolean
  showControls?: boolean
  enableZoom?: boolean
  enableFullscreen?: boolean
  enableKeyboard?: boolean
  enableTouch?: boolean
  maxZoom?: number
  minZoom?: number
  zoomStep?: number
}

export interface LoadingSpinnerProps extends ComponentProps {
  size?: 'small' | 'medium' | 'large' | 'xlarge'
  type?: 'circle' | 'dots' | 'pulse' | 'bars' | 'icon'
  context?: 'verification' | 'scanning' | 'processing' | 'loading'
  message?: string
  color?: string
  icon?: React.ComponentType<any>
  centerInParent?: boolean
  overlay?: boolean
  onCancel?: () => void
}

/**
 * Form and Input Types
 */
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'select' | 'textarea' | 'checkbox' | 'file'
  required?: boolean
  placeholder?: string
  options?: FormOption[]
  validation?: ValidationRule[]
}

export interface FormOption {
  value: string | number
  label: string
  disabled?: boolean
}

export interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern'
  value?: any
  message: string
}

export interface FormError {
  field: string
  message: string
}

/**
 * Navigation and UI Types
 */
export interface NavigationItem {
  label: string
  href: string
  description?: string
  icon?: React.ComponentType<any>
  children?: NavigationItem[]
  external?: boolean
}

export interface Breadcrumb {
  label: string
  href?: string
  current?: boolean
}

export interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  actions?: ToastAction[]
}

export interface ToastAction {
  label: string
  onClick: () => void
}

/**
 * Analytics and Tracking Types
 */
export interface AnalyticsEvent {
  name: string
  category: string
  action: string
  label?: string
  value?: number
  properties?: Record<string, any>
  userId?: string
  sessionId?: string
  timestamp: string
}

export interface PerformanceMetric {
  name: string
  value: number
  unit: string
  timestamp: string
  url?: string
  userAgent?: string
}

/**
 * Search and Filter Types
 */
export interface SearchFilters {
  query?: string
  status?: VerificationStatus[]
  brand?: string[]
  dateRange?: {
    start: string
    end: string
  }
  riskScore?: {
    min: number
    max: number
  }
  location?: string[]
}

export interface SearchResult<T = Product> {
  items: T[]
  total: number
  facets?: SearchFacet[]
  suggestions?: string[]
}

export interface SearchFacet {
  name: string
  values: SearchFacetValue[]
}

export interface SearchFacetValue {
  value: string
  count: number
  selected?: boolean
}

/**
 * Settings and Configuration Types
 */
export interface AppSettings {
  theme: 'light' | 'dark' | 'system'
  language: string
  notifications: NotificationSettings
  privacy: PrivacySettings
  accessibility: AccessibilitySettings
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  sms: boolean
  marketing: boolean
}

export interface PrivacySettings {
  analytics: boolean
  marketing: boolean
  functional: boolean
  required: boolean
}

export interface AccessibilitySettings {
  reduceMotion: boolean
  highContrast: boolean
  fontSize: 'small' | 'medium' | 'large'
  screenReader: boolean
}

/**
 * Utility Types
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>

/**
 * Event Handler Types
 */
export type EventHandler<T = any> = (event: T) => void
export type AsyncEventHandler<T = any> = (event: T) => Promise<void>

/**
 * Environment and Configuration Types
 */
export interface Environment {
  NODE_ENV: 'development' | 'production' | 'test'
  NEXT_PUBLIC_SUPABASE_URL: string
  NEXT_PUBLIC_SUPABASE_ANON_KEY: string
  SUPABASE_SERVICE_ROLE_KEY: string
  NEXTAUTH_URL: string
  NEXTAUTH_SECRET: string
  NEXT_PUBLIC_GA_ID?: string
  NEXT_PUBLIC_API_URL: string
}

/**
 * Export all types for easy importing
 */
export type * from './components'
export type * from './api'