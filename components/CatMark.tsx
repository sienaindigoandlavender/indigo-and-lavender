// Placeholder cat mark until Jacqueline's own logo file arrives: a sitting cat in one line.
export default function CatMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M17 13l1.5-6 4 4.5h3l4-4.5L31 13c2 2 3 4.5 3 7.5 0 3-1.5 5.5-3.5 7l2.5 12c.3 1.5-.8 2.5-2.2 2.5H17.2c-1.4 0-2.5-1-2.2-2.5l2.5-12c-2-1.5-3.5-4-3.5-7 0-3 1-5.5 3-7.5z" />
      <path d="M33 40c4 0 7-2 7-6s-3-5-5-4" />
      <circle cx="20.5" cy="19.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="27.5" cy="19.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
