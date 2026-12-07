/** Soft drifting mist bands, pure CSS (cheap on phones, stops for reduced motion). */
export default function Mist({ className = '' }) {
  return (
    <div className={`mist ${className}`} aria-hidden="true">
      <span className="mist__band mist__band--1" />
      <span className="mist__band mist__band--2" />
      <span className="mist__band mist__band--3" />
    </div>
  );
}
