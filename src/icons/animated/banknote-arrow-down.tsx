import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Withdrawal: the slot of a cash machine opens above the note and takes it in; the arrow winds up under the slot,
// then pulls down hard and the note comes out after it in one go, and the slot closes.
const css = `
.la-banknote-arrow-down .la-banknote-arrow-down__fx-slot { opacity: 0; }
.la-banknote-arrow-down .la-banknote-arrow-down__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__note, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__note { animation: la-banknote-arrow-down-note 1080ms both; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__fx-slot, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__fx-slot { animation: la-banknote-arrow-down-fx-slot 1080ms both; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__arrow, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__arrow { animation: la-banknote-arrow-down-arrow 1080ms both; }
@keyframes la-banknote-arrow-down-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  8.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.93% { transform: translate(0, -15px); animation-timing-function: steps(1, end); }
  43.52% { transform: translate(0, -15px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.41% { transform: translate(0, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.52% { transform: none; }
  100% { transform: none; }
}
@keyframes la-banknote-arrow-down-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: scale(0.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.48% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  81.57% { opacity: 0; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.1, 1); }
}
@keyframes la-banknote-arrow-down-arrow {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.52% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.04% { transform: translate(0, -9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.52% { transform: translate(0, -9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.41% { transform: translate(0, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.52% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-down .la-banknote-arrow-down__note, .la-banknote-arrow-down .la-banknote-arrow-down__fx-slot, .la-banknote-arrow-down .la-banknote-arrow-down__arrow { animation: none !important; } }
`

export function BanknoteArrowDownIcon({ size = 24, animate, className, ...props }: BanknoteArrowDownIconProps) {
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
      className={`la-banknote-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-banknote-arrow-down-slot-${id}`}><rect x="-12" y="3" width="48" height="33" fill="#fff" stroke="none" /></mask>
      </defs>
      {/* the slot of the machine; the note is hidden above it */}
      <path className="la-banknote-arrow-down__fx-slot" d="M1.5 3h21" />
      <g mask={`url(#la-banknote-arrow-down-slot-${id})`}>
        <g className="la-banknote-arrow-down__note">
          <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
          <path d="M18 12h.01" />
          <path d="M6 12h.01" />
          <circle cx="12" cy="12" r="2" />
        </g>
      </g>
      <g className="la-banknote-arrow-down__arrow">
        <path d="m16 19 3 3 3-3" />
        <path d="M19 16v6" />
      </g>
    </svg>
  )
}

export default BanknoteArrowDownIcon
