import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fed out: a slot opens above the note and draws it in half way, then feeds it back out in three even pulls, and the
// slot closes.
const css = `
.la-banknote .la-banknote__fx-slot { opacity: 0; }
.la-banknote .la-banknote__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote:hover .la-banknote__note, .la-banknote.la-on .la-banknote__note { animation: la-banknote-note 1150ms both; }
.la-banknote:hover .la-banknote__fx-slot, .la-banknote.la-on .la-banknote__fx-slot { animation: la-banknote-fx-slot 1150ms both; }
@keyframes la-banknote-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: translate(0, -6px); animation-timing-function: steps(1, end); }
  34% { transform: translate(0, -6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: translate(0, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { transform: translate(0, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-banknote-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: scale(.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: scale(0, 1); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: scale(0, 1); }
}
@media (prefers-reduced-motion: reduce) { .la-banknote .la-banknote__note, .la-banknote .la-banknote__fx-slot { animation: none !important; } }
`

export function BanknoteIcon({ size = 24, animate, className, ...props }: BanknoteIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-banknote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-banknote-slot-${id}`}><rect x="-12" y="3" width="48" height="33" fill="#fff" stroke="none" /></mask>
      </defs>
      {/* the slot of the machine; the note is hidden above it */}
      <path className="la-banknote__fx-slot" d="M1.5 3h21" />
      <g mask={`url(#la-banknote-slot-${id})`}>
        <g className="la-banknote__note">
          <rect width="20" height="12" x="2" y="6" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 12h.01M18 12h.01" />
        </g>
      </g>
    </svg>
  )
}

export default BanknoteIcon
