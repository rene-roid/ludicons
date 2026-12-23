import type { SVGProps } from 'react'

export interface CableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live wire: the upper plug lights up solid and sends two long fat surges of power racing down the cable and round its
// loops; the lower plug lights up as the first one hits it, and each hit shoots sparks out past its prongs.
const css = `
.la-cable { overflow: visible; }
.la-cable .la-cable__fx-a, .la-cable .la-cable__fx-b, .la-cable .la-cable__fx-surge-1, .la-cable .la-cable__fx-surge-2, .la-cable .la-cable__fx-spark { opacity: 0; }
.la-cable:hover .la-cable__fx-a, .la-cable.la-on .la-cable__fx-a { animation: la-cable-fx-a 1.2s both; }
.la-cable:hover .la-cable__fx-b, .la-cable.la-on .la-cable__fx-b { animation: la-cable-fx-b 1.2s both; }
.la-cable:hover .la-cable__fx-surge-1, .la-cable.la-on .la-cable__fx-surge-1 { animation: la-cable-fx-surge-1 1.2s both; }
.la-cable:hover .la-cable__fx-surge-2, .la-cable.la-on .la-cable__fx-surge-2 { animation: la-cable-fx-surge-2 1.2s both; }
.la-cable:hover .la-cable__fx-spark, .la-cable.la-on .la-cable__fx-spark { animation: la-cable-fx-spark 1.2s both; }
@keyframes la-cable-fx-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  56% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-cable-fx-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-cable-fx-surge-1 {
  0% { opacity: 0; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  7% { opacity: 1; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  42% { opacity: 1; stroke-dashoffset: .27; animation-timing-function: steps(1, end); }
  42.1% { opacity: 0; stroke-dashoffset: .27; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dashoffset: .27; }
}
@keyframes la-cable-fx-surge-2 {
  0% { opacity: 0; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  36% { opacity: 1; stroke-dashoffset: -.98; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  71% { opacity: 1; stroke-dashoffset: .27; animation-timing-function: steps(1, end); }
  71.1% { opacity: 0; stroke-dashoffset: .27; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dashoffset: .27; }
}
@keyframes la-cable-fx-spark {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  39% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  56% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.75; animation-timing-function: steps(1, end); }
  56.1% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  79% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  85% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.75; animation-timing-function: steps(1, end); }
  85.1% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cable .la-cable__fx-a, .la-cable .la-cable__fx-b, .la-cable .la-cable__fx-surge-1, .la-cable .la-cable__fx-surge-2, .la-cable .la-cable__fx-spark { animation: none !important; } }
`

export function CableIcon({ size = 24, animate, className, ...props }: CableIconProps) {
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
      className={`la-cable${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
      <path d="M17 21v-2" />
      <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path d="M21 21v-2" />
      <path d="M3 5V3" />
      <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      <path d="M7 5V3" />
      {/* the surges, the two plugs lit up solid, and the sparks */}
      <path className="la-cable__fx-surge-1" pathLength={1} strokeWidth={4} strokeDasharray=".27 2" d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path className="la-cable__fx-surge-2" pathLength={1} strokeWidth={4} strokeDasharray=".27 2" d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path className="la-cable__fx-a" fill="currentColor" d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      <path className="la-cable__fx-b" fill="currentColor" d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
      <path className="la-cable__fx-spark" pathLength={1} d="m14.2 23.8-2.2 2.7" />
      <path className="la-cable__fx-spark" pathLength={1} d="M19 24.5V28" />
      <path className="la-cable__fx-spark" pathLength={1} d="m23.8 23.8 2.2 2.7" />
    </svg>
  )
}

export default CableIcon
