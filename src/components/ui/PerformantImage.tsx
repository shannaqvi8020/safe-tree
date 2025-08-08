import React from 'react';

interface PerformantImageProps {
  src: string;
  alt: string;
  className?: string;
  width: number;
  height: number;
  priority?: boolean;
  mobileWidth?: number;
  mobileHeight?: number;
}

const PerformantImage: React.FC<PerformantImageProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  mobileWidth,
  mobileHeight
}) => {
  // Generate WebP version of the source
  const webpSrc = src.replace(/\.(png|jpg|jpeg)$/i, '.webp');
  
  return (
    <picture className={className}>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority && { fetchPriority: 'high' as any })}
        className="w-full h-full object-cover"
      />
    </picture>
  );
};

export default PerformantImage;