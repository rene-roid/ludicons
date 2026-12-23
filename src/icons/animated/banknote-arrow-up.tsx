import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deposit: the slot of a cash machine opens above the note; the arrow crouches and drives the note up into it in one
// shove, the slot snaps shut on it, and the arrow drops back and deals out the next note.
const css = `
.la-banknote-arrow-up .la-banknote-arrow-up__fx-slot { opacity: 0; }
.la-banknote-arrow-up .la-banknote-arrow-up__note { transform-box: view-box; transform-origin: 8px 13px; }
.la-banknote-arrow-up .la-banknote-arrow-up__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__note, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__note { animation: la-banknote-arrow-up-note 1060ms both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__fx-slot, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__fx-slot { animation: la-banknote-arrow-up-fx-slot 1060ms both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-arrow 1060ms both; }
@keyframes la-banknote-arrow-up-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.09% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.64% { transform: translate(0, 0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.62% { transform: translate(0, -17px); animation-timing-function: steps(1, end); }
  62.26% { transform: translate(0, -17px); animation-timing-function: steps(1, end); }
  63.21% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.91% { transform: none; }
  100% { transform: none; }
}
@keyframes la-banknote-arrow-up-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: scale(0.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.49% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  39.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.4% { opacity: 1; transform: translate(0, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.32% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  61.42% { opacity: 0; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.1, 1); }
}
@keyframes la-banknote-arrow-up-arrow {
  0% { transform: none; animation-timing-function: steps(1, end); }
  8.49% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.64% { transform: translate(0, 0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.74% { transform: translate(0, -10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.51% { transform: translate(0, -10.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.94% { transform: translate(0, -10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.09% { transform: translate(0, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.36% { transform: none; }
  100% { transform: none; }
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
