// Бор шугаман кофены аяганы икон (өөрөө зурсан SVG). Өнгө нь currentColor.
export default function CoffeeIcon({ size = "1.25em", className = "", title }) {
  return (
    <svg
      className={`coffee-icon ${className}`.trim()}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path className="ci-steam" d="M23 22 C18 17 27 14 22 7" strokeWidth="3" />
      <path className="ci-steam" d="M32 20 C27 13 37 10 31 2" strokeWidth="3.4" />
      <path className="ci-steam" d="M41 22 C37 17 45 14 41 8" strokeWidth="2.6" />
      <path d="M10.5 29.5 Q11 50 29 52.5 Q46 51.5 49.5 30" strokeWidth="3.6" />
      <ellipse cx="30" cy="29.5" rx="19.5" ry="5" strokeWidth="2.2" />
      <path d="M13 29.5 Q19 25.5 31 25.8 Q43 26.2 46.5 29.5 Q39 28.6 33 30.2 Q27.5 31.6 31.5 33.4 Q21 34 13 29.5 Z" fill="currentColor" stroke="none" />
      <path d="M49 33 Q58 32 56.5 39 Q55 44.5 46 45" strokeWidth="3" />
      <path d="M5 49 Q31 63 60 48 Q31 57.5 5 49 Z" fill="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
