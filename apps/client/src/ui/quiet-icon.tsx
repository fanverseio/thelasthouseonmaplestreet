/** A small locket with a slash through it while the Angel is quiet (touch button and HUD). */
export function QuietIcon({ quiet, size = 22 }: { quiet: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" data-quiet={quiet ? 'true' : 'false'}>
      <path d="M8 2.5 L12 8 L16 2.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="12" cy="15" rx="5.6" ry="6.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="15" r="1.7" fill="currentColor" />
      {quiet ? <line x1="4" y1="21" x2="20" y2="5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /> : null}
    </svg>
  );
}
