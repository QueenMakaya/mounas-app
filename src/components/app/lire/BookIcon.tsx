/**
 * The « Lire » picture: an open book in the Mounas colours, a red page and a
 * purple page, with the reading bar and its ball underneath, like the slider
 * the child uses. Drawn rather than an emoji so it matches the chess pieces.
 */
export default function BookIcon({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path d="M24 12c-5-4-11-5-18-4v24c7-1 13 0 18 4z" fill="#E63946" />
      <path d="M24 12c5-4 11-5 18-4v24c-7-1-13 0-18 4z" fill="#5B1F8C" />
      <path d="M24 12v24" stroke="#FDF6EC" strokeWidth="1.6" />
      <path d="M10 15.5c3.5-.4 7 0 10 1.6M10 20.5c3.5-.4 7 0 10 1.6M28 17.1c3-1.6 6.5-2 10-1.6M28 22.1c3-1.6 6.5-2 10-1.6" stroke="#FDF6EC" strokeWidth="1.8" strokeLinecap="round" opacity=".75" />
      <rect x="9" y="40" width="30" height="3.4" rx="1.7" fill="#F4A340" />
      <circle cx="16" cy="41.7" r="4" fill="#2EC4B6" />
    </svg>
  );
}
