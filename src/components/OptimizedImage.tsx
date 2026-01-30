import React, { useState, useRef, useEffect } from "react";
import { useIntersectionObserver } from "@/src/hooks/useIntersectionObserver";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  priority?: boolean;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
  onLoad?: () => void;
  onError?: () => void;
}

/**
 * Optimized Image component with lazy loading and blur placeholder
 * Similar to Next.js Image component
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  placeholder = "empty",
  blurDataURL,
  onLoad,
  onError,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const isVisible = useIntersectionObserver(imgRef, {
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  const shouldLoad = priority || isVisible;

  useEffect(() => {
    if (!shouldLoad || !imgRef.current) return;

    const img = imgRef.current;
    if (img.complete) {
      setIsLoaded(true);
    }
  }, [shouldLoad]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const imageStyle: React.CSSProperties = {
    width: width || "100%",
    height: height || "auto",
    objectFit: "cover",
    transition: "opacity 0.3s ease-in-out",
    opacity: isLoaded ? 1 : 0,
  };

  const placeholderStyle: React.CSSProperties = {
    width: width || "100%",
    height: height || "auto",
    backgroundColor: "#e5e7eb",
    backgroundImage: blurDataURL ? `url(${blurDataURL})` : undefined,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(10px)",
    transition: "opacity 0.3s ease-in-out",
    opacity: isLoaded ? 0 : 1,
    position: "absolute",
    top: 0,
    left: 0,
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {placeholder !== "empty" && !isLoaded && (
        <div style={placeholderStyle} aria-hidden='true' />
      )}
      <img
        ref={imgRef}
        src={shouldLoad ? src : undefined}
        alt={alt}
        style={imageStyle}
        onLoad={handleLoad}
        onError={handleError}
        loading={priority ? "eager" : "lazy"}
        decoding='async'
      />
      {hasError && (
        <div
          className='flex items-center justify-center bg-gray-200 text-gray-500'
          style={{ width, height }}
        >
          <span className='text-sm'>Failed to load image</span>
        </div>
      )}
    </div>
  );
};
