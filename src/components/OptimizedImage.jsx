import { useState, useEffect, useRef } from 'react';

/**
 * Optimized Image Component with:
 * - Lazy loading with Intersection Observer
 * - Responsive srcset
 * - WebP with fallback
 * - Placeholder/skeleton loading
 * - Error handling
 */
const OptimizedImage = ({
    src,
    alt,
    width,
    height,
    className = '',
    sizes = '100vw',
    priority = false,
    objectFit = 'cover',
    placeholder = 'blur',
    onLoad,
    onError,
    ...props
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [isInView, setIsInView] = useState(priority);
    const imgRef = useRef(null);

    // Intersection Observer for lazy loading
    useEffect(() => {
        if (priority || !imgRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsInView(true);
                        observer.disconnect();
                    }
                });
            },
            {
                rootMargin: '50px', // Start loading 50px before image enters viewport
                threshold: 0.01
            }
        );

        observer.observe(imgRef.current);

        return () => {
            if (imgRef.current) {
                observer.unobserve(imgRef.current);
            }
        };
    }, [priority]);

    const handleLoad = (e) => {
        setIsLoaded(true);
        if (onLoad) onLoad(e);
    };

    const handleError = (e) => {
        setHasError(true);
        if (onError) onError(e);
    };

    // Generate srcset for responsive images
    const generateSrcSet = (baseSrc) => {
        if (!baseSrc) return '';

        // If it's a data URI, return as is (no srcset needed)
        if (baseSrc.startsWith('data:')) {
            return '';
        }

        // If it's an external URL or already has query params, return as is
        if (baseSrc.startsWith('http') || baseSrc.includes('?')) {
            return baseSrc;
        }

        // For local images, generate different sizes
        const ext = baseSrc.split('.').pop();
        const baseUrl = baseSrc.replace(`.${ext}`, '');

        return `
      ${baseUrl}-320w.${ext} 320w,
      ${baseUrl}-640w.${ext} 640w,
      ${baseUrl}-1024w.${ext} 1024w,
      ${baseUrl}-1920w.${ext} 1920w
    `.trim();
    };

    // Check if WebP is supported (simple check)
    const supportsWebP = () => {
        const elem = document.createElement('canvas');
        if (elem.getContext && elem.getContext('2d')) {
            return elem.toDataURL('image/webp').indexOf('data:image/webp') === 0;
        }
        return false;
    };

    // Get WebP source if available
    const getWebPSrc = (originalSrc) => {
        if (!originalSrc || originalSrc.startsWith('http') || originalSrc.startsWith('data:')) return null;

        const ext = originalSrc.split('.').pop();
        if (ext === 'svg') return null; // Don't convert SVG

        return originalSrc.replace(`.${ext}`, '.webp');
    };

    const webpSrc = getWebPSrc(src);
    const shouldLoad = isInView || priority;

    return (
        <div
            ref={imgRef}
            className={`relative overflow-hidden ${className}`}
            style={{ width, height }}
        >
            {/* Placeholder/Skeleton */}
            {!isLoaded && !hasError && (
                <div
                    className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer"
                    style={{
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 2s infinite linear'
                    }}
                    aria-hidden="true"
                />
            )}

            {/* Error State */}
            {hasError && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                    <div className="text-center p-4">
                        <svg
                            className="w-12 h-12 mx-auto text-gray-400 mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Image not available
                        </p>
                    </div>
                </div>
            )}

            {/* Actual Image */}
            {shouldLoad && !hasError && (
                <picture>
                    {/* WebP source */}
                    {webpSrc && (
                        <source
                            type="image/webp"
                            srcSet={generateSrcSet(webpSrc)}
                            sizes={sizes}
                        />
                    )}

                    {/* Fallback image */}
                    <img
                        src={src}
                        srcSet={generateSrcSet(src)}
                        sizes={sizes}
                        alt={alt}
                        width={width}
                        height={height}
                        loading={priority ? 'eager' : 'lazy'}
                        onLoad={handleLoad}
                        onError={handleError}
                        className={`
              w-full h-full transition-opacity duration-300
              ${isLoaded ? 'opacity-100' : 'opacity-0'}
              ${objectFit === 'cover' ? 'object-cover' : ''}
              ${objectFit === 'contain' ? 'object-contain' : ''}
              ${objectFit === 'fill' ? 'object-fill' : ''}
            `}
                        {...props}
                    />
                </picture>
            )}
        </div>
    );
};

/**
 * Avatar component for user profile images
 */
const Avatar = ({
    src,
    alt,
    size = 'md',
    className = '',
    fallbackText,
    ...props
}) => {
    const sizes = {
        xs: 'w-6 h-6',
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
        '2xl': 'w-20 h-20'
    };

    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
        // Fallback to initials
        const initials = fallbackText
            ? fallbackText.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
            : '?';

        return (
            <div
                className={`${sizes[size]} rounded-full bg-gradient-to-br from-primary-500 to-blue-500 flex items-center justify-center text-white font-semibold ${className}`}
                aria-label={alt}
            >
                {initials}
            </div>
        );
    }

    return (
        <OptimizedImage
            src={src}
            alt={alt}
            width={sizes[size].split(' ')[0].replace('w-', '') * 4}
            height={sizes[size].split(' ')[1].replace('h-', '') * 4}
            className={`${sizes[size]} rounded-full ${className}`}
            objectFit="cover"
            onError={() => setHasError(true)}
            {...props}
        />
    );
};

/**
 * Logo component for certification logos
 */
const Logo = ({
    src,
    alt,
    width = 120,
    height = 60,
    className = '',
    ...props
}) => {
    return (
        <OptimizedImage
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={className}
            objectFit="contain"
            {...props}
        />
    );
};

/**
 * Project thumbnail component
 */
const ProjectThumbnail = ({
    src,
    alt,
    className = '',
    aspectRatio = '16/9',
    ...props
}) => {
    const aspectRatios = {
        '16/9': 'aspect-video',
        '4/3': 'aspect-4/3',
        '1/1': 'aspect-square',
        '3/2': 'aspect-3/2'
    };

    return (
        <div className={`relative ${aspectRatios[aspectRatio] || 'aspect-video'} ${className}`}>
            <OptimizedImage
                src={src}
                alt={alt}
                className="absolute inset-0"
                objectFit="cover"
                {...props}
            />
        </div>
    );
};

// Export all components
export { OptimizedImage, Avatar, Logo, ProjectThumbnail };
export default OptimizedImage;
