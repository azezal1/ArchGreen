/**
 * Image optimization utilities
 */

/**
 * Generate placeholder image URL (for development)
 * Uses inline SVG data URI to avoid external dependencies
 */
export const getPlaceholderImage = (width = 400, height = 300, text = 'Project') => {
  // Create inline SVG placeholder
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#10b981"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="24" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
    </svg>
  `.trim();
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

/**
 * Generate project thumbnail URL
 */
export const getProjectThumbnail = (projectId, size = 'medium') => {
  const sizes = {
    small: '320x180',
    medium: '640x360',
    large: '1024x576'
  };
  
  // In production, this would point to your CDN/storage
  // For now, return placeholder
  return getPlaceholderImage(
    sizes[size].split('x')[0],
    sizes[size].split('x')[1],
    'Project'
  );
};

/**
 * Generate user avatar URL
 */
export const getUserAvatar = (userId, size = 'medium') => {
  const sizes = {
    small: 32,
    medium: 64,
    large: 128
  };
  
  // In production, this would point to your CDN/storage
  // For now, return placeholder
  return `https://ui-avatars.com/api/?name=${userId}&size=${sizes[size]}&background=059669&color=fff`;
};

/**
 * Generate certification logo URL
 */
export const getCertificationLogo = (certType) => {
  const logos = {
    'IGBC': '/assets/logos/igbc.svg',
    'LEED': '/assets/logos/leed.svg',
    'LEED India': '/assets/logos/leed.svg',
    'GRIHA': '/assets/logos/griha.svg'
  };
  
  return logos[certType] || getPlaceholderImage(120, 60, certType);
};

/**
 * Optimize SVG string
 */
export const optimizeSVG = (svgString) => {
  return svgString
    .replace(/\s+/g, ' ') // Remove extra whitespace
    .replace(/<!--.*?-->/g, '') // Remove comments
    .replace(/\n/g, '') // Remove newlines
    .trim();
};

/**
 * Check if image format is supported
 */
export const isImageFormatSupported = (format) => {
  const formats = {
    webp: () => {
      const elem = document.createElement('canvas');
      if (elem.getContext && elem.getContext('2d')) {
        return elem.toDataURL('image/webp').indexOf('data:image/webp') === 0;
      }
      return false;
    },
    avif: () => {
      const elem = document.createElement('canvas');
      if (elem.getContext && elem.getContext('2d')) {
        return elem.toDataURL('image/avif').indexOf('data:image/avif') === 0;
      }
      return false;
    }
  };
  
  return formats[format] ? formats[format]() : false;
};

/**
 * Preload critical images
 */
export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

/**
 * Preload multiple images
 */
export const preloadImages = (srcArray) => {
  return Promise.all(srcArray.map(src => preloadImage(src)));
};

/**
 * Get responsive image sizes
 */
export const getResponsiveSizes = (breakpoints = {}) => {
  const defaultBreakpoints = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    ...breakpoints
  };
  
  return `
    (max-width: ${defaultBreakpoints.sm}) 100vw,
    (max-width: ${defaultBreakpoints.md}) 50vw,
    (max-width: ${defaultBreakpoints.lg}) 33vw,
    25vw
  `.trim();
};

/**
 * Convert image to base64 (for small images/icons)
 */
export const imageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Compress image before upload
 */
export const compressImage = (file, maxWidth = 1920, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            resolve(new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now()
            }));
          },
          'image/jpeg',
          quality
        );
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default {
  getPlaceholderImage,
  getProjectThumbnail,
  getUserAvatar,
  getCertificationLogo,
  optimizeSVG,
  isImageFormatSupported,
  preloadImage,
  preloadImages,
  getResponsiveSizes,
  imageToBase64,
  compressImage
};
