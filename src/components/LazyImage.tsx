import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Set true only for above-the-fold hero/header assets that must load immediately. */
  eager?: boolean;
  /** IntersectionObserver rootMargin before triggering download. Defaults to '180px 0px'. */
  rootMargin?: string;
}

export function LazyImage({
  src,
  alt = '',
  className = '',
  eager = false,
  rootMargin = '180px 0px',
  onLoad,
  onError,
  ...rest
}: LazyImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => eager || typeof window === 'undefined' || !('IntersectionObserver' in window),
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (eager || shouldLoad) return;
    const el = imgRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [eager, shouldLoad, rootMargin]);

  useEffect(() => {
    if (!shouldLoad) return;
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [shouldLoad, src]);

  return (
    <img
      ref={imgRef}
      src={shouldLoad ? src : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
      className={`${className} ${
        eager ? '' : `transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`
      }`}
      {...rest}
    />
  );
}
