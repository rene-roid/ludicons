import { type SVGProps } from 'react'

export interface AtomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Electrons in orbit: one electron swells out of each orbit and runs once round it, the two in opposite directions, wiping the old line away ahead of
// it and leaving a fresh one behind, and melts back into the line where it started.
const css = `
.la-atom .la-atom__fx-electron-a, .la-atom .la-atom__fx-electron-b { opacity: 0; }
.la-atom:hover .la-atom__orbit-a, .la-atom.la-on .la-atom__orbit-a { animation: la-atom-orbit-a 1.1s both; }
.la-atom:hover .la-atom__orbit-b, .la-atom.la-on .la-atom__orbit-b { animation: la-atom-orbit-b 1.1s both; }
.la-atom:hover .la-atom__fx-electron-a, .la-atom.la-on .la-atom__fx-electron-a { animation: la-atom-electron-a 1.1s both; }
.la-atom:hover .la-atom__fx-electron-b, .la-atom.la-on .la-atom__fx-electron-b { animation: la-atom-electron-b 1.1s both; }
@keyframes la-atom-orbit-a {
  0% { stroke-dasharray: 0 0 1.05 2; animation-timing-function: linear; }
  2% { stroke-dasharray: 0.000 0.000 1.05 2; animation-timing-function: linear; }
  8% { stroke-dasharray: 0.013 0.104 1.05 2; animation-timing-function: linear; }
  14% { stroke-dasharray: 0.049 0.207 1.05 2; animation-timing-function: linear; }
  20% { stroke-dasharray: 0.104 0.311 1.05 2; animation-timing-function: linear; }
  28% { stroke-dasharray: 0.202 0.380 1.05 2; animation-timing-function: linear; }
  36% { stroke-dasharray: 0.320 0.380 1.05 2; animation-timing-function: linear; }
  44% { stroke-dasharray: 0.450 0.380 1.05 2; animation-timing-function: linear; }
  52% { stroke-dasharray: 0.583 0.380 1.05 2; animation-timing-function: linear; }
  60% { stroke-dasharray: 0.711 0.289 1.05 2; animation-timing-function: linear; }
  68% { stroke-dasharray: 0.825 0.175 1.05 2; animation-timing-function: linear; }
  76% { stroke-dasharray: 0.916 0.084 1.05 2; animation-timing-function: linear; }
  82% { stroke-dasharray: 0.966 0.034 1.05 2; animation-timing-function: linear; }
  88% { stroke-dasharray: 0.994 0.006 1.05 2; animation-timing-function: linear; }
  92%, 100% { stroke-dasharray: 1.05 0 1.05 2; }
}
@keyframes la-atom-orbit-b {
  0% { stroke-dasharray: 1 0 1.05 2; animation-timing-function: linear; }
  2% { stroke-dasharray: 1.000 0.000 1.05 2; animation-timing-function: linear; }
  8% { stroke-dasharray: 0.884 0.104 1.05 2; animation-timing-function: linear; }
  14% { stroke-dasharray: 0.744 0.207 1.05 2; animation-timing-function: linear; }
  20% { stroke-dasharray: 0.585 0.311 1.05 2; animation-timing-function: linear; }
  28% { stroke-dasharray: 0.418 0.380 1.05 2; animation-timing-function: linear; }
  36% { stroke-dasharray: 0.300 0.380 1.05 2; animation-timing-function: linear; }
  44% { stroke-dasharray: 0.170 0.380 1.05 2; animation-timing-function: linear; }
  52% { stroke-dasharray: 0.037 0.380 1.05 2; animation-timing-function: linear; }
  60% { stroke-dasharray: 0.000 0.289 1.05 2; animation-timing-function: linear; }
  68% { stroke-dasharray: 0.000 0.175 1.05 2; animation-timing-function: linear; }
  76% { stroke-dasharray: 0.000 0.084 1.05 2; animation-timing-function: linear; }
  82% { stroke-dasharray: 0.000 0.034 1.05 2; animation-timing-function: linear; }
  88% { stroke-dasharray: 0.000 0.006 1.05 2; animation-timing-function: linear; }
  92%, 100% { stroke-dasharray: 0 0 1.05 2; }
}
@keyframes la-atom-electron-a {
  0% { opacity: 0; stroke-width: 2px; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-width: 2.00px; stroke-dasharray: 0 2; stroke-dashoffset: -0.000; animation-timing-function: linear; }
  8% { opacity: 1; stroke-width: 3.37px; stroke-dasharray: 0 2; stroke-dashoffset: -0.013; animation-timing-function: linear; }
  14% { opacity: 1; stroke-width: 4.74px; stroke-dasharray: 0 2; stroke-dashoffset: -0.049; animation-timing-function: linear; }
  20% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.104; animation-timing-function: linear; }
  28% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.202; animation-timing-function: linear; }
  36% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.320; animation-timing-function: linear; }
  44% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.450; animation-timing-function: linear; }
  52% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.583; animation-timing-function: linear; }
  60% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.711; animation-timing-function: linear; }
  68% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.825; animation-timing-function: linear; }
  76% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.916; animation-timing-function: linear; }
  82% { opacity: 1; stroke-width: 4.00px; stroke-dasharray: 0 2; stroke-dashoffset: -0.966; animation-timing-function: linear; }
  88% { opacity: 1; stroke-width: 2.80px; stroke-dasharray: 0 2; stroke-dashoffset: -0.994; animation-timing-function: linear; }
  92% { opacity: 1; stroke-width: 2.00px; stroke-dasharray: 0 2; stroke-dashoffset: -1.000; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 0 2; stroke-dashoffset: -1; }
}
@keyframes la-atom-electron-b {
  0% { opacity: 0; stroke-width: 2px; stroke-dasharray: 0 2; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-width: 2.00px; stroke-dasharray: 0 2; stroke-dashoffset: -1.000; animation-timing-function: linear; }
  8% { opacity: 1; stroke-width: 3.37px; stroke-dasharray: 0 2; stroke-dashoffset: -0.987; animation-timing-function: linear; }
  14% { opacity: 1; stroke-width: 4.74px; stroke-dasharray: 0 2; stroke-dashoffset: -0.951; animation-timing-function: linear; }
  20% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.896; animation-timing-function: linear; }
  28% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.798; animation-timing-function: linear; }
  36% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.680; animation-timing-function: linear; }
  44% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.550; animation-timing-function: linear; }
  52% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.417; animation-timing-function: linear; }
  60% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.289; animation-timing-function: linear; }
  68% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.175; animation-timing-function: linear; }
  76% { opacity: 1; stroke-width: 5.20px; stroke-dasharray: 0 2; stroke-dashoffset: -0.084; animation-timing-function: linear; }
  82% { opacity: 1; stroke-width: 4.00px; stroke-dasharray: 0 2; stroke-dashoffset: -0.034; animation-timing-function: linear; }
  88% { opacity: 1; stroke-width: 2.80px; stroke-dasharray: 0 2; stroke-dashoffset: -0.006; animation-timing-function: linear; }
  92% { opacity: 1; stroke-width: 2.00px; stroke-dasharray: 0 2; stroke-dashoffset: 0.000; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 0 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-atom .la-atom__orbit-a, .la-atom .la-atom__orbit-b, .la-atom .la-atom__fx-electron-a, .la-atom .la-atom__fx-electron-b { animation: none !important; } }
`

export function AtomIcon({ size = 24, animate, className, ...props }: AtomIconProps) {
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
      className={`la-atom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="1" />
      <path className="la-atom__orbit-a" pathLength={1} d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
      <path className="la-atom__orbit-b" pathLength={1} d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
      <path className="la-atom__fx-electron-a" pathLength={1} d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
      <path className="la-atom__fx-electron-b" pathLength={1} d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
    </svg>
  )
}

export default AtomIcon
