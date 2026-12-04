/** Monogram „KZ” – ten sam znak co ikona karty przeglądarki (app/icon.svg). */
export default function Monogram({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0f172a" />
      <g fill="none" strokeWidth="2.6" strokeLinecap="square">
        <path d="M8.5 9v14M15 9l-5.5 7 5.5 7" stroke="#fff" />
        <path d="M18.5 9h6l-6 14h6" stroke="#ea580c" />
      </g>
    </svg>
  );
}
