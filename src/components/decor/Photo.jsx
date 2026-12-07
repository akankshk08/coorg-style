/**
 * One photograph, never stretched (object-fit: cover), lazy by default.
 * `position` controls which part stays visible when cropped for portrait phones.
 */
export default function Photo({ src, alt, position = 'center', eager = false, className = '' }) {
  return (
    <img
      className={`photo ${className}`}
      src={`${import.meta.env.BASE_URL}assets/${src}`}
      alt={alt}
      width="1672"
      height="941"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      style={{ objectPosition: position }}
    />
  );
}
