import { type SVGProps, useId } from 'react'

export interface CreditCardReaderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Chip and pay: the card is pulled back and pushed into the reader until it is swallowed, a reading light runs across
// the reader from one end to the other, and the card is handed back.
const css = `
.la-credit-card-reader .la-credit-card-reader__card { transform-box: view-box; transform-origin: 12px -10.2px; }
.la-credit-card-reader .la-credit-card-reader__fx-slot, .la-credit-card-reader .la-credit-card-reader__fx-read, .la-credit-card-reader .la-credit-card-reader__fx-sweep { opacity: 0; }
.la-credit-card-reader:hover .la-credit-card-reader__card, .la-credit-card-reader.la-on .la-credit-card-reader__card { animation: la-credit-card-reader-card 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__open, .la-credit-card-reader.la-on .la-credit-card-reader__open { animation: la-credit-card-reader-open 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__fx-slot, .la-credit-card-reader.la-on .la-credit-card-reader__fx-slot { animation: la-credit-card-reader-fx-slot 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__fx-read, .la-credit-card-reader.la-on .la-credit-card-reader__fx-read { animation: la-credit-card-reader-fx-read 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__fx-sweep, .la-credit-card-reader.la-on .la-credit-card-reader__fx-sweep { animation: la-credit-card-reader-fx-sweep 1.2s both; }
@keyframes la-credit-card-reader-card {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: scale(1.05); stroke-width: 1.9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 60.83% { transform: scale(.55); stroke-width: 3.64; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  93.33%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-credit-card-reader-open {
  0% { transform: none; animation-timing-function: steps(1, end); }
  1% { transform: translateY(17.6px); animation-timing-function: steps(1, end); }
  94.17%, 100% { transform: none; }
}
@keyframes la-credit-card-reader-fx-slot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  94.17%, 100% { opacity: 0; }
}
@keyframes la-credit-card-reader-fx-read {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.83% { opacity: 1; animation-timing-function: steps(1, end); }
  69.17%, 100% { opacity: 0; }
}
@keyframes la-credit-card-reader-fx-sweep {
  0% { transform: translateX(-24px); animation-timing-function: steps(1, end); }
  30.83% { transform: translateX(-24px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.67%, 50.83% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.33%, 100% { transform: translateX(24px); }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-reader .la-credit-card-reader__card, .la-credit-card-reader .la-credit-card-reader__open, .la-credit-card-reader .la-credit-card-reader__fx-slot, .la-credit-card-reader .la-credit-card-reader__fx-read, .la-credit-card-reader .la-credit-card-reader__fx-sweep { animation: none !important; } }
`

export function CreditCardReaderIcon({ size = 24, animate, className, ...props }: CreditCardReaderIconProps) {
  const id = `la-credit-card-reader-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-credit-card-reader${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-out`}><rect className="la-credit-card-reader__open" x="0" y="-9.2" width="24" height="40" /></clipPath>
        <clipPath id={`${id}-sweep`}><rect className="la-credit-card-reader__fx-sweep" width="24" height="24" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-out)`}>
        <g className="la-credit-card-reader__card">
          <path d="M15 16v1" />
          <path d="M16.963 7.734A1 1 0 0 0 15.999 7H8.003a1 1 0 0 0-.964.734L4.073 18.467A2 2 0 0 0 6 21h12a2 2 0 0 0 1.927-2.532z" />
          <path d="m9 21 2-14" />
        </g>
      </g>
      <path d="M2.678 8.5A2 2 0 0 1 2 7V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a2 2 0 0 1-.676 1.499" />
      <path className="la-credit-card-reader__fx-slot" d="M6.83 8.5L7.039 7.734A1 1 0 0 1 8.003 7H15.999a1 1 0 0 1 .964.734L17.17 8.5" />
      <g clipPath={`url(#${id}-sweep)`}>
        <path className="la-credit-card-reader__fx-read" fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      </g>
    </svg>
  )
}

export default CreditCardReaderIcon
