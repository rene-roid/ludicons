import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deposit: a slot opens above the note; the arrow crouches and drives the note half way up into it in one shove, and as it sinks
// back to its place the note comes out with it again and the slot closes.
const css = `
.la-banknote-arrow-up .la-banknote-arrow-up__fx-slot { opacity: 0; }
.la-banknote-arrow-up .la-banknote-arrow-up__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__note, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__note { animation: la-banknote-arrow-up-note 1060ms both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__fx-slot, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__fx-slot { animation: la-banknote-arrow-up-fx-slot 1060ms both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-arrow 1060ms both; }
@keyframes la-banknote-arrow-up-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  39% { transform: translate(0, -6px); animation-timing-function: steps(1, end); }
  52% { transform: translate(0, -6px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-banknote-arrow-up-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: scale(.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: scale(0, 1); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: scale(0, 1); }
}
@keyframes la-banknote-arrow-up-arrow {
  0% { transform: none; animation-timing-function: steps(1, end); }
  8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21% { transform: translate(0, .9px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  38% { transform: translate(0, -6px); animation-timing-function: steps(1, end); }
  52% { transform: translate(0, -6px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-up .la-banknote-arrow-up__note, .la-banknote-arrow-up .la-banknote-arrow-up__fx-slot, .la-banknote-arrow-up .la-banknote-arrow-up__arrow { animation: none !important; } }
`

export function BanknoteArrowUpIcon({ size = 24, animate, className, ...props }: BanknoteArrowUpIconProps) {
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
      className={`la-banknote-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-banknote-arrow-up-slot-${id}`}><rect x="-12" y="3" width="48" height="33" fill="#fff" stroke="none" /></mask>
      </defs>
      {/* the slot of the machine; the note is hidden above it */}
      <path className="la-banknote-arrow-up__fx-slot" d="M1.5 3h21" />
      <g mask={`url(#la-banknote-arrow-up-slot-${id})`}>
        <g className="la-banknote-arrow-up__note">
          <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
          <path d="M18 12h.01" />
          <path d="M6 12h.01" />
          <circle cx="12" cy="12" r="2" />
        </g>
      </g>
      <g className="la-banknote-arrow-up__arrow">
        <path d="M19 22v-6" />
        <path d="m22 19-3-3-3 3" />
      </g>
    </svg>
  )
}

export default BanknoteArrowUpIcon
