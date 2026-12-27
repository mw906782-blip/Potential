
import { useState, useRef, useEffect } from "react";

const ImageWithSkeleton = ({
  src,
  alt,
  className = "",
  imageClassName = "",
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const startTime = useRef(Date.now());
  const timerRef = useRef(null);

  const handleImageLoad = () => {
    const elapsed = Date.now() - startTime.current;
    const remainingTime = Math.max(0, 350 - elapsed);

    timerRef.current = setTimeout(() => {
      setIsLoaded(true);
    }, remainingTime);
  };

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>

      {!isLoaded && !hasError && (
        <div className="absolute inset-0 animate-pulse bg-gray-200" />
      )}

      {!hasError && (
        <img
          src={src}
          alt={alt}
          loading={props.loading || "lazy"}
          decoding="async"
          onLoad={handleImageLoad}
          onError={() => setHasError(true)}
          className={`${imageClassName} ${
            isLoaded ? "opacity-100" : "opacity-0"
          } transition-opacity duration-500`}
        />
      )}

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-sm text-gray-500">
          Image unavailable
        </div>
      )}

    </div>
  );
};

export default ImageWithSkeleton;
