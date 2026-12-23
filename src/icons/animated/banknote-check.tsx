import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment accepted: the machine's slot opens above the note and draws it in smoothly, all the way; the check pulls
// back and flicks out, and the note is handed back in one glide as the slot closes.
const css = `
.la-banknote-check .la-banknote-check__fx-slot { opacity: 0; }
.la-banknote-check .la-banknote-check__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote-check:hover .la-banknote-check__note, .la-banknote-check.la-on .la-banknote-check__note { animation: la-banknote-check-note 1100ms both; }
.la-banknote-check:hover .la-banknote-check__fx-slot, .la-banknote-check.la-on .la-banknote-check__fx-slot { animation: la-banknote-check-fx-slot 1100ms both; }
.la-banknote-check:hover .la-banknote-check__check, .la-banknote-check.la-on .la-banknote-check__check { animation: la-banknote-check-check 1100ms both; }
@keyframes la-banknote-check-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  8.18% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.64% { transform: translate(0, -15px); animation-timing-function: steps(1, end); }
  53.64% { transform: translate(0, -15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.45% { transform: none; }
  100% { transform: none; }
}
@keyframes la-banknote-check-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: scale(0.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.18% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.45% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  85.55% { opacity: 0; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.1, 1); }
}
@keyframes la-banknote-check-check {
  0% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24.55% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.64% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.44; animation-timing-function: steps(1, end); }
  37.27% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.44; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.73% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.18% { transform: translate(0, -1.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.27% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-check .la-banknote-check__note, .la-banknote-check .la-banknote-check__fx-slot, .la-banknote-check .la-banknote-check__check { animation: none !important; } }
`

export function BanknoteCheckIcon({ size = 24, animate, className, ...props }: BanknoteCheckIconProps) {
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
      className={`la-banknote-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-banknote-check-slot-${id}`}><rect x="-12" y="3" width="48" height="33" fill="#fff" stroke="none" /></mask>
      </defs>
      {/* the slot of the machine; the note is hidden above it */}
      <path className="la-banknote-check__fx-slot" d="M1.5 3h21" />
      <g mask={`url(#la-banknote-check-slot-${id})`}>
        <g className="la-banknote-check__note">
          <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875" />
          <path d="M18 12h.01" />
          <path d="M6 12h.01" />
          <circle cx="12" cy="12" r="2" />
        </g>
      </g>
      <path className="la-banknote-check__check" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default BanknoteCheckIcon
