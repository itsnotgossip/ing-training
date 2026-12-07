// The tail under a card that makes it a speech bubble, shaped like the one on
// the logo, with a softly rounded tip. Colour it with a text class that
// matches the card, such as "text-lilac". The card needs `relative`.
export function BubbleTail({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 32" className={`absolute left-14 top-[calc(100%-1px)] h-8 w-10 ${className}`}>
      <path d="M0 0H40L8.5 27.5Q0 34.5 0 23.5Z" fill="currentColor" />
    </svg>
  );
}
