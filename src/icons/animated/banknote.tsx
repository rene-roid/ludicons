import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BanknoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hot off the press: the slot of a cash machine opens above the note and swallows it, then prints it back out, line
// by line, in four chattering jerks, and the slot snaps shut.
const css = `
.la-banknote .la-banknote__fx-slot { opacity: 0; }
.la-banknote .la-banknote__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-banknote:hover .la-banknote__note, .la-banknote.la-on .la-banknote__note { animation: la-banknote-note 1150ms both; }
.la-banknote:hover .la-banknote__fx-slot, .la-banknote.la-on .la-banknote__fx-slot { animation: la-banknote-fx-slot 1150ms both; }
@keyframes la-banknote-note {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.48% { transform: translate(0, -15px); animation-timing-function: steps(1, end); }
  30.43% { transform: translate(0, -15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52% { transform: translate(0, -11.2px); animation-timing-function: steps(1, end); }
  40.87% { transform: translate(0, -11.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { transform: translate(0, -7.5px); animation-timing-function: steps(1, end); }
  51.3% { transform: translate(0, -7.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { transform: translate(0, -3.8px); animation-timing-function: steps(1, end); }
  61.74% { transform: translate(0, -3.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.57% { transform: translate(0, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-banknote-fx-slot {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: scale(0.15, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  7.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  30.43% { opacity: 1; transform: translate(0, -0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.87% { opacity: 1; transform: translate(0, -0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.3% { opacity: 1; transform: translate(0, -0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  61.74% { opacity: 1; transform: translate(0, -0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  76.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.22% { opacity: 1; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  85.3% { opacity: 0; transform: scale(0.1, 1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.1, 1); }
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
