import { type SVGProps, useId } from 'react'

export interface CreditCardReaderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Chip and pay: the card is pulled back and pushed into the reader until it is swallowed, the reader blinks solid
// twice as it reads it, and hands the card back.
const css = `
.la-credit-card-reader__card { transform-box: view-box; transform-origin: 12px -10.2px; }
.la-credit-card-reader__fx-slot, .la-credit-card-reader__fx-read { opacity: 0; }
.la-credit-card-reader:hover .la-credit-card-reader__card, .la-credit-card-reader.la-on .la-credit-card-reader__card { animation: la-credit-card-reader-card 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__open, .la-credit-card-reader.la-on .la-credit-card-reader__open { animation: la-credit-card-reader-open 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__fx-slot, .la-credit-card-reader.la-on .la-credit-card-reader__fx-slot { animation: la-credit-card-reader-slot 1.2s both; }
.la-credit-card-reader:hover .la-credit-card-reader__fx-read, .la-credit-card-reader.la-on .la-credit-card-reader__fx-read { animation: la-credit-card-reader-read 1.2s both; }
@keyframes la-credit-card-reader-card {
  0% { transform: none; stroke-width: 2.00; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: scale(1.05); stroke-width: 1.90; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: scale(0.55); stroke-width: 3.64; }
  64% { transform: scale(0.55); stroke-width: 3.64; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90% { transform: none; stroke-width: 2.00; }
  100% { transform: none; stroke-width: 2.00; }
}
@keyframes la-credit-card-reader-open {
  0% { transform: none; animation-timing-function: steps(1, end); }
  1% { transform: translateY(17.6px); animation-timing-function: steps(1, end); }
  91% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-reader-slot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  91% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-credit-card-reader-read {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; animation-timing-function: steps(1, end); }
  41% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-reader .la-credit-card-reader__card, .la-credit-card-reader .la-credit-card-reader__open, .la-credit-card-reader .la-credit-card-reader__fx-slot, .la-credit-card-reader .la-credit-card-reader__fx-read { animation: none !important; } }
`

export function CreditCardReaderIcon({ size = 24, animate, className, ...props }: CreditCardReaderIconProps) {
  const id = `la-credit-card-reader-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      <path className="la-credit-card-reader__fx-read" fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export default CreditCardReaderIcon
