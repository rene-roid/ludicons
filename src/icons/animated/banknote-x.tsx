import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The machine won't take it: the note is fed into the slot and spat straight back out, is tried again and spat out
// again, and the X, which had lifted off, is slammed down on it: not accepted.
const css = `
.la-banknote-x .la-banknote-x__fx-slot { opacity: 0; }
.la-banknote-x .la-banknote-x__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote-x .la-banknote-x__x { transform-box: fill-box; transform-origin: center; }
.la-banknote-x:hover .la-banknote-x__note, .la-banknote-x.la-on .la-banknote-x__note { animation: la-banknote-x-note 1120ms both; }
.la-banknote-x:hover .la-banknote-x__fx-slot, .la-banknote-x.la-on .la-banknote-x__fx-slot { animation: la-banknote-x-fx-slot 1120ms both; }
.la-banknote-x:hover .la-banknote-x__x, .la-banknote-x.la-on .la-banknote-x__x { animation: la-banknote-x-x 1120ms both; }
@keyframes la-banknote-x-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.43% { transform: translate(0, -9px); animation-timing-function: steps(1, end); }
  25.89% { transform: translate(0, -9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.14% { transform: none; animation-timing-function: steps(1, end); }
  38.39% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.79% { transform: translate(0, -9px); animation-timing-function: steps(1, end); }
  57.14% { transform: translate(0, -9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.39% { transform: none; animation-timing-function: steps(1, end); }
  65.18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.64% { transform: translate(0, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.36% { transform: none; }
  100% { transform: none; }
}
@keyframes la-banknote-x-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: scale(0.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.14% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  21.43% { opacity: 1; transform: none; animation-timing-function: linear; }
  23.21% { opacity: 1; transform: translate(0.9px, 0); animation-timing-function: linear; }
  25.89% { opacity: 1; transform: translate(-0.9px, 0); animation-timing-function: linear; }
  28.57% { opacity: 1; transform: translate(0.9px, 0); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.79% { opacity: 1; transform: none; animation-timing-function: linear; }
  54.46% { opacity: 1; transform: translate(0.9px, 0); animation-timing-function: linear; }
  57.14% { opacity: 1; transform: translate(-0.9px, 0); animation-timing-function: linear; }
  59.82% { opacity: 1; transform: translate(0.9px, 0); animation-timing-function: linear; }
  62.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  75.89% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.82% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  84.91% { opacity: 0; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.1, 1); }
}
@keyframes la-banknote-x-x {
  0% { transform: none; animation-timing-function: steps(1, end); }
  41.96% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.57% { transform: translate(-0.6px, -3px) rotate(-25deg); animation-timing-function: steps(1, end); }
  58.04% { transform: translate(-0.6px, -3px) rotate(-25deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.29% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-x .la-banknote-x__note, .la-banknote-x .la-banknote-x__fx-slot, .la-banknote-x .la-banknote-x__x { animation: none !important; } }
`

export function BanknoteXIcon({ size = 24, animate, className, ...props }: BanknoteXIconProps) {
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
      className={`la-banknote-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-banknote-x-slot-${id}`}><rect x="-12" y="3" width="48" height="33" fill="#fff" stroke="none" /></mask>
      </defs>
      {/* the slot of the machine; the note is hidden above it */}
      <path className="la-banknote-x__fx-slot" d="M1.5 3h21" />
      <g mask={`url(#la-banknote-x-slot-${id})`}>
        <g className="la-banknote-x__note">
          <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
          <path d="M18 12h.01" />
          <path d="M6 12h.01" />
          <circle cx="12" cy="12" r="2" />
        </g>
      </g>
      <g className="la-banknote-x__x">
        <path d="m17 17 5 5" />
        <path d="m22 17-5 5" />
      </g>
    </svg>
  )
}

export default BanknoteXIcon
