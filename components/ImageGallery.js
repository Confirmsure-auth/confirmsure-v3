/**
 * ImageGallery Component
 * 
 * Advanced image viewer for product verification photos.
 * Provides zoom, navigation, and accessibility features.
 * 
 * Key Features:
 * - Responsive image display with Next.js Image optimization
 * - Keyboard navigation (arrow keys, escape)
 * - Touch/swipe support for mobile devices
 * - Zoom functionality with pan/drag
 * - Fullscreen mode
 * - Accessibility features for screen readers
 * - Lazy loading for performance
 * - Marker highlights for authentication points
 * 
 * User Experience:
 * - Smooth transitions and animations
 * - Loading states for better perceived performance
 * - Error handling for failed image loads
 * - Touch-friendly controls on mobile
 * - Keyboard shortcuts for power users
 * 
 * Performance Optimizations:
 * - Image preloading for smooth navigation
 * - Efficient state management
 * - Optimized re-renders
 * - Memory cleanup on unmount
 */

'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut,
  RotateCw,
  Download,
  Maximize,
  Minimize,
  X,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Eye,
  Info,
  AlertCircle,
  Loader
} from 'lucide-react'

/**
 * Default Props for ImageGallery
 * 
 * Sensible defaults that can be overridden by parent components.
 */
const DEFAULT_PROPS = {
  autoPlay: false,
  autoPlayInterval: 5000,
  showThumbnails: true,
  showControls: true,
  showMarkers: true,
  enableZoom: true,
  enableFullscreen: true,
  enableKeyboard: true,
  enableTouch: true,
  maxZoom: 3,
  minZoom: 1,
  zoomStep: 0.5,
}

/**
 * ImageGallery Component
 * 
 * Professional image gallery with advanced features for product verification.
 * 
 * @param {Object} props - Component props
 * @param {Array} props.images - Array of image objects
 * @param {number} props.initialIndex - Starting image index
 * @param {Function} props.onImageChange - Callback when image changes
 * @param {Function} props.onMarkerClick - Callback when marker is clicked
 * @param {boolean} props.showMarkers - Whether to show authentication markers
 * @param {...Object} props.options - Additional configuration options
 */
export default function ImageGallery({ 
  images = [], 
  initialIndex = 0,
  onImageChange,
  onMarkerClick,
  className = '',
  ...options 
}) {
  // Merge options with defaults
  const config = { ...DEFAULT_PROPS, ...options }
  
  // Component State
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(config.autoPlay)
  const [zoom, setZoom] = useState(config.minZoom)
  const [rotation, setRotation] = useState(0)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [loadingStates, setLoadingStates] = useState({})
  const [errorStates, setErrorStates] = useState({})
  
  // Refs
  const galleryRef = useRef(null)
  const imageRef = useRef(null)
  const autoPlayRef = useRef(null)
  const touchStartRef = useRef(null)
  
  // Current image data
  const currentImage = images[currentIndex] || null
  
  /**
   * Navigation Functions
   * 
   * Handle image navigation with boundary checking.
   */
  const goToNext = useCallback(() => {
    const newIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0
    setCurrentIndex(newIndex)
    resetImageState()
    onImageChange?.(newIndex, images[newIndex])
  }, [currentIndex, images.length, onImageChange])
  
  const goToPrevious = useCallback(() => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1
    setCurrentIndex(newIndex)
    resetImageState()
    onImageChange?.(newIndex, images[newIndex])
  }, [currentIndex, images.length, onImageChange])
  
  const goToIndex = useCallback((index) => {
    if (index >= 0 && index < images.length) {
      setCurrentIndex(index)
      resetImageState()
      onImageChange?.(index, images[index])
    }
  }, [images.length, onImageChange])
  
  /**
   * Reset Image State
   * 
   * Reset zoom, rotation, and position when changing images.
   */
  const resetImageState = () => {
    setZoom(config.minZoom)
    setRotation(0)
    setPosition({ x: 0, y: 0 })
  }
  
  /**
   * Zoom Functions
   * 
   * Handle image zooming with constraints.
   */
  const zoomIn = () => {
    const newZoom = Math.min(zoom + config.zoomStep, config.maxZoom)
    setZoom(newZoom)
  }
  
  const zoomOut = () => {
    const newZoom = Math.max(zoom - config.zoomStep, config.minZoom)
    setZoom(newZoom)
    
    // Reset position if zoomed out completely
    if (newZoom === config.minZoom) {
      setPosition({ x: 0, y: 0 })
    }
  }
  
  const resetZoom = () => {
    setZoom(config.minZoom)
    setPosition({ x: 0, y: 0 })
  }
  
  /**
   * Rotation Function
   * 
   * Rotate image in 90-degree increments.
   */
  const rotateImage = () => {
    setRotation((prev) => (prev + 90) % 360)
  }
  
  /**
   * Fullscreen Functions
   * 
   * Handle fullscreen mode with browser API.
   */
  const enterFullscreen = () => {
    if (galleryRef.current?.requestFullscreen) {
      galleryRef.current.requestFullscreen()
      setIsFullscreen(true)
    }
  }
  
  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }
  
  /**
   * AutoPlay Functions
   * 
   * Handle automatic slideshow functionality.
   */
  const startAutoPlay = () => {
    setIsPlaying(true)
    autoPlayRef.current = setInterval(goToNext, config.autoPlayInterval)
  }
  
  const stopAutoPlay = () => {
    setIsPlaying(false)
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current)
      autoPlayRef.current = null
    }
  }
  
  const toggleAutoPlay = () => {
    if (isPlaying) {
      stopAutoPlay()
    } else {
      startAutoPlay()
    }
  }
  
  /**
   * Mouse/Touch Event Handlers
   * 
   * Handle dragging for image panning when zoomed.
   */
  const handleMouseDown = (e) => {
    if (zoom > config.minZoom) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      })
    }
  }
  
  const handleMouseMove = (e) => {
    if (isDragging && zoom > config.minZoom) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }
  
  const handleMouseUp = () => {
    setIsDragging(false)
  }
  
  /**
   * Touch Event Handlers
   * 
   * Handle touch gestures for mobile devices.
   */
  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }
  
  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return
    
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y
    
    // Only trigger navigation if the swipe is primarily horizontal
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        goToPrevious()
      } else {
        goToNext()
      }
    }
    
    touchStartRef.current = null
  }
  
  /**
   * Keyboard Event Handler
   * 
   * Handle keyboard shortcuts for navigation and controls.
   */
  const handleKeyDown = useCallback((e) => {
    if (!config.enableKeyboard) return
    
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault()
        goToPrevious()
        break
      case 'ArrowRight':
        e.preventDefault()
        goToNext()
        break
      case 'Escape':
        if (isFullscreen) {
          exitFullscreen()
        }
        break
      case '+':
      case '=':
        e.preventDefault()
        zoomIn()
        break
      case '-':
        e.preventDefault()
        zoomOut()
        break
      case '0':
        e.preventDefault()
        resetZoom()
        break
      case ' ':
        e.preventDefault()
        toggleAutoPlay()
        break
    }
  }, [goToPrevious, goToNext, isFullscreen, config.enableKeyboard])
  
  /**
   * Image Loading Handlers
   * 
   * Track loading and error states for better UX.
   */
  const handleImageLoad = (index) => {
    setLoadingStates(prev => ({ ...prev, [index]: false }))
  }
  
  const handleImageError = (index) => {
    setLoadingStates(prev => ({ ...prev, [index]: false }))
    setErrorStates(prev => ({ ...prev, [index]: true }))
  }
  
  const handleImageLoadStart = (index) => {
    setLoadingStates(prev => ({ ...prev, [index]: true }))
    setErrorStates(prev => ({ ...prev, [index]: false }))
  }
  
  /**
   * Effect: Keyboard Event Listener
   */
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
  
  /**
   * Effect: Mouse Event Listeners
   */
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])
  
  /**
   * Effect: AutoPlay Management
   */
  useEffect(() => {
    if (isPlaying && images.length > 1) {
      startAutoPlay()
    } else {
      stopAutoPlay()
    }
    
    return () => stopAutoPlay()
  }, [isPlaying, images.length])
  
  /**
   * Effect: Fullscreen Change Listener
   */
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])
  
  /**
   * Effect: Initial Loading States
   */
  useEffect(() => {
    const initialLoadingStates = {}
    const initialErrorStates = {}
    
    images.forEach((_, index) => {
      initialLoadingStates[index] = false
      initialErrorStates[index] = false
    })
    
    setLoadingStates(initialLoadingStates)
    setErrorStates(initialErrorStates)
  }, [images])
  
  // Early return if no images
  if (!images || images.length === 0) {
    return (
      <div className={`bg-neutral-100 rounded-xl flex items-center justify-center p-8 ${className}`}>
        <div className="text-center space-y-2">
          <Eye className="h-12 w-12 text-neutral-400 mx-auto" />
          <p className="text-neutral-600">No images to display</p>
        </div>
      </div>
    )
  }
  
  return (
    <div
      ref={galleryRef}
      className={`relative bg-black rounded-xl overflow-hidden ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''} ${className}`}
    >
      {/* Main Image Display */}
      <div className="relative aspect-[4/3] bg-neutral-900">
        {currentImage && (
          <>
            {/* Loading State */}
            {loadingStates[currentIndex] && (
              <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
                <div className="text-center space-y-3">
                  <Loader className="h-8 w-8 text-neutral-400 animate-spin mx-auto" />
                  <p className="text-neutral-400 text-sm">Loading image...</p>
                </div>
              </div>
            )}
            
            {/* Error State */}
            {errorStates[currentIndex] && (
              <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
                <div className="text-center space-y-3">
                  <AlertCircle className="h-8 w-8 text-danger-500 mx-auto" />
                  <p className="text-neutral-400 text-sm">Failed to load image</p>
                  <button
                    onClick={() => handleImageLoadStart(currentIndex)}
                    className="text-primary-400 hover:text-primary-300 text-sm underline"
                  >
                    Retry
                  </button>
                </div>
              </div>
            )}
            
            {/* Image Container */}
            <div
              className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
                isDragging ? 'cursor-grabbing' : zoom > config.minZoom ? 'cursor-grab' : 'cursor-default'
              }`}
              onMouseDown={handleMouseDown}
              onTouchStart={config.enableTouch ? handleTouchStart : undefined}
              onTouchEnd={config.enableTouch ? handleTouchEnd : undefined}
            >
              {/* Actual Image */}
              <div
                className="relative transition-transform duration-300"
                style={{
                  transform: `
                    scale(${zoom}) 
                    rotate(${rotation}deg) 
                    translate(${position.x / zoom}px, ${position.y / zoom}px)
                  `,
                }}
              >
                <Image
                  ref={imageRef}
                  src={currentImage.url || '/placeholder-image.jpg'}
                  alt={currentImage.caption || `Image ${currentIndex + 1}`}
                  width={800}
                  height={600}
                  className="max-w-full max-h-full object-contain"
                  onLoadingComplete={() => handleImageLoad(currentIndex)}
                  onError={() => handleImageError(currentIndex)}
                  onLoadStart={() => handleImageLoadStart(currentIndex)}
                  priority={currentIndex === 0}
                  quality={90}
                />
              </div>
              
              {/* Authentication Markers */}
              {config.showMarkers && currentImage.markers && zoom >= 1.5 && (
                <div className="absolute inset-0">
                  {currentImage.markers.map((marker, index) => (
                    <button
                      key={index}
                      className="absolute group animate-pulse"
                      style={{
                        left: `${marker.x}%`,
                        top: `${marker.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      onClick={() => onMarkerClick?.(marker)}
                      aria-label={`Authentication marker: ${marker.label}`}
                    >
                      {/* Marker Dot */}
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary-500 rounded-full blur-xl opacity-50 group-hover:opacity-75" />
                        <div className="relative w-4 h-4 bg-white rounded-full shadow-elevation-2 border-2 border-primary-500">
                          <div className="absolute inset-1 bg-primary-500 rounded-full" />
                        </div>
                      </div>
                      
                      {/* Marker Label */}
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        <div className="bg-neutral-900 text-white text-xs px-2 py-1 rounded shadow-elevation-2">
                          {marker.label}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-neutral-900" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Navigation Arrows */}
            {images.length > 1 && config.showControls && (
              <>
                <button
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                
                <button
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
            
            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <div className="bg-black/70 text-white text-sm px-3 py-1 rounded-full backdrop-blur-sm">
                  {currentIndex + 1} / {images.length}
                </div>
              </div>
            )}
            
            {/* Control Bar */}
            {config.showControls && (
              <div className="absolute top-4 right-4 flex items-center gap-2">
                {/* Zoom Controls */}
                {config.enableZoom && (
                  <>
                    <button
                      onClick={zoomOut}
                      disabled={zoom <= config.minZoom}
                      className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-white"
                      aria-label="Zoom out"
                    >
                      <ZoomOut className="h-5 w-5" />
                    </button>
                    
                    <div className="px-3 py-1 bg-black/50 text-white text-sm rounded backdrop-blur-sm">
                      {Math.round(zoom * 100)}%
                    </div>
                    
                    <button
                      onClick={zoomIn}
                      disabled={zoom >= config.maxZoom}
                      className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-white"
                      aria-label="Zoom in"
                    >
                      <ZoomIn className="h-5 w-5" />
                    </button>
                  </>
                )}
                
                {/* Rotate Button */}
                <button
                  onClick={rotateImage}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Rotate image"
                >
                  <RotateCw className="h-5 w-5" />
                </button>
                
                {/* Fullscreen Toggle */}
                {config.enableFullscreen && (
                  <button
                    onClick={isFullscreen ? exitFullscreen : enterFullscreen}
                    className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  >
                    {isFullscreen ? (
                      <Minimize className="h-5 w-5" />
                    ) : (
                      <Maximize className="h-5 w-5" />
                    )}
                  </button>
                )}
                
                {/* Download Button */}
                <a
                  href={currentImage.url}
                  download={currentImage.filename || `image-${currentIndex + 1}.jpg`}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Download image"
                >
                  <Download className="h-5 w-5" />
                </a>
              </div>
            )}
            
            {/* AutoPlay Controls */}
            {images.length > 1 && (
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <button
                  onClick={toggleAutoPlay}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label={isPlaying ? 'Pause slideshow' : 'Start slideshow'}
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="h-5 w-5" />
                  )}
                </button>
                
                <button
                  onClick={() => goToIndex(0)}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Go to first image"
                >
                  <SkipBack className="h-5 w-5" />
                </button>
                
                <button
                  onClick={() => goToIndex(images.length - 1)}
                  className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-all duration-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Go to last image"
                >
                  <SkipForward className="h-5 w-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Thumbnail Strip */}
      {config.showThumbnails && images.length > 1 && (
        <div className="bg-neutral-800 p-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`
                  flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200
                  ${index === currentIndex 
                    ? 'border-primary-500 shadow-elevation-2' 
                    : 'border-transparent hover:border-neutral-600'
                  }
                `}
                aria-label={`Go to image ${index + 1}`}
              >
                <Image
                  src={image.thumbnailUrl || image.url}
                  alt={image.caption || `Thumbnail ${index + 1}`}
                  width={80}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Image Caption */}
      {currentImage?.caption && (
        <div className="bg-neutral-800 text-white p-4 border-t border-neutral-700">
          <p className="text-sm text-center">{currentImage.caption}</p>
        </div>
      )}
    </div>
  )
}