/** The French market basket (same drawing as Zfriti's): woven palm leaf, two leather handles. Takes the text colour. */
export default function BasketIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M9 13C9 3.5 23 3.5 23 13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M12 13C12 6.5 20 6.5 20 13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M4.5 12.5H27.5L27 16H5Z" />
      <path d="M5.4 17.2H26.6L26.1 20.2H5.9Z" />
      <path d="M6.1 21.4H25.9L25.4 24.4H6.6Z" />
      <path d="M6.8 25.6H25.2L24.8 27.6Q24.6 28.6 23.6 28.6H8.4Q7.4 28.6 7.2 27.6Z" />
    </svg>
  );
}
