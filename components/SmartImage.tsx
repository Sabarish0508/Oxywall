import React, { useState } from 'react';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1647629317743-5b16c8848762?auto=format&fit=crop&q=80&w=1000';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

/** Image wrapper with graceful fallback so broken external URLs never render blank frames. */
const SmartImage: React.FC<SmartImageProps> = ({
  src,
  fallbackSrc = FALLBACK_IMAGE,
  alt = '',
  className = '',
  ...rest
}) => {
  const [imgSrc, setImgSrc] = useState<string>(src || fallbackSrc);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...rest}
      src={imgSrc}
      alt={alt}
      loading={rest.loading || 'lazy'}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
        setLoaded(true);
      }}
      className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-90'}`}
    />
  );
};

export default SmartImage;
