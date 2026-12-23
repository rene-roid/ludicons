import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BeefIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the grill: the heat comes up from below and sears the steak dark from its lower edge to the top, all but the
// bone; pale grill marks show across it and steam curls up off both sides, and then it cools down again.
const css = `
.la-beef .la-beef__fx-sear, .la-beef .la-beef__fx-marks, .la-beef .la-beef__fx-steam-l, .la-beef .la-beef__fx-steam-r { opacity: 0; }
.la-beef:hover .la-beef__fx-sear, .la-beef.la-on .la-beef__fx-sear { animation: la-beef-fx-sear 1250ms both; }
.la-beef:hover .la-beef__fx-marks, .la-beef.la-on .la-beef__fx-marks { animation: la-beef-fx-marks 1250ms both; }
.la-beef:hover .la-beef__fx-steam-l, .la-beef.la-on .la-beef__fx-steam-l { animation: la-beef-fx-steam-l 1250ms both; }
.la-beef:hover .la-beef__fx-steam-r, .la-beef.la-on .la-beef__fx-steam-r { animation: la-beef-fx-steam-r 1250ms both; }
@keyframes la-beef-fx-sear {
  0% { opacity: 1; transform: translate(0, 17px); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: translate(0, 17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4% { opacity: 1; transform: translate(0, 17px); animation-timing-function: steps(1, end); }
  90.48% { opacity: 0; transform: translate(0, 17px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0, 17px); }
}
@keyframes la-beef-fx-marks {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; animation-timing-function: steps(1, end); }
  88% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-beef-fx-steam-l {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: ease-out; }
  44.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  70.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-beef-fx-steam-r {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: ease-out; }
  52.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  78.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-beef .la-beef__fx-sear, .la-beef .la-beef__fx-marks, .la-beef .la-beef__fx-steam-l, .la-beef .la-beef__fx-steam-r { animation: none !important; } }
`

export function BeefIcon({ size = 24, animate, className, ...props }: BeefIconProps) {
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
      className={`la-beef${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-beef-face-${id}`}><path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3z" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-beef-marks-${id}`}>
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle cx="12.5" cy="8.5" r="1.5" fill="#000" stroke="none" />
          <path className="la-beef__fx-marks" stroke="#000" strokeWidth={1.5} d="m5.6 15.7 1.9-3.1M9.3 15l1.9-2.8M13 13.4l1.3-1.9" />
        </mask>
      </defs>
      <path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" />
      <path d="m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
      <circle cx="12.5" cy="8.5" r="2.5" />
      <g clipPath={`url(#la-beef-face-${id})`}><g mask={`url(#la-beef-marks-${id})`}><rect className="la-beef__fx-sear" fill="currentColor" stroke="none" x="0" y="1" width="20" height="18" /></g></g>
      <path className="la-beef__fx-steam-l" pathLength={1} strokeWidth={1.7} d="M3.2 8c-1.3-1.2 1.2-1.9 0-3.1s1.2-1.9 0-3.1" />
      <path className="la-beef__fx-steam-r" pathLength={1} strokeWidth={1.7} d="M21.2 6.8c-1.3-1.2 1.2-1.9 0-3.1s.9-1.4.3-2.2" />
    </svg>
  )
}

export default BeefIcon
