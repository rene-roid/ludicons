import type { SVGProps } from 'react'

export interface LensConvexIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Burning glass: three rays of sunlight run into the lens, light it up solid and come out all bent in to one single
// point, and there it gets so hot that a flame leaps up and flickers; then the light is gone and it goes out.
const css = `
.la-lens-convex { overflow: visible; }
.la-lens-convex .la-lens-convex__fx-in, .la-lens-convex .la-lens-convex__fx-out, .la-lens-convex .la-lens-convex__fx-solid { opacity: 0; }
.la-lens-convex .la-lens-convex__fx-flame { opacity: 0; transform-box: view-box; transform-origin: 25.7px 15.9px; }
.la-lens-convex:hover .la-lens-convex__fx-in, .la-lens-convex.la-on .la-lens-convex__fx-in { animation: la-lens-convex-in 1.25s both; }
.la-lens-convex:hover .la-lens-convex__fx-solid, .la-lens-convex.la-on .la-lens-convex__fx-solid { animation: la-lens-convex-lit 1.25s steps(1, end) both; }
.la-lens-convex:hover .la-lens-convex__fx-out, .la-lens-convex.la-on .la-lens-convex__fx-out { animation: la-lens-convex-out 1.25s both; }
.la-lens-convex:hover .la-lens-convex__fx-flame, .la-lens-convex.la-on .la-lens-convex__fx-flame { animation: la-lens-convex-flame 1.25s both; }
@keyframes la-lens-convex-in {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  61.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  72.88% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@keyframes la-lens-convex-out {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: linear; }
  27.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  74.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  85.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  85.68% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@keyframes la-lens-convex-lit {
  0% { opacity: 0; }
  13.6% { opacity: 1; }
  75.2% { opacity: 0; }
}
@keyframes la-lens-convex-flame {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  24.8% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { opacity: 1; transform: scale(1, 1.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.8% { opacity: 1; transform: scale(1.04, .86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.2% { opacity: 1; transform: scale(1, 1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.6% { opacity: 1; transform: scale(1.04, .88); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: scale(1, 1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.4% { opacity: 1; transform: scale(1, .9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72% { opacity: 1; transform: scale(.95, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.8% { opacity: 1; transform: scale(.25); animation-timing-function: steps(1, end); }
  80.88% { opacity: 0; transform: scale(.25); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.25); }
}
@media (prefers-reduced-motion: reduce) { .la-lens-convex .la-lens-convex__fx-in, .la-lens-convex .la-lens-convex__fx-solid, .la-lens-convex .la-lens-convex__fx-out, .la-lens-convex .la-lens-convex__fx-flame { animation: none !important; } }
`

export function LensConvexIcon({ size = 24, animate, className, ...props }: LensConvexIconProps) {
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
      className={`la-lens-convex${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lens-convex__fx-in" pathLength={1} d="M1 6H5.2" />
      <path className="la-lens-convex__fx-in" pathLength={1} d="M1 12H4.2" />
      <path className="la-lens-convex__fx-in" pathLength={1} d="M1 18H5.2" />
      <path d="M13.433 2a1 1 0 0 1 .824.448 18 18 0 0 1 0 19.104 1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448 18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z" />
      <path className="la-lens-convex__fx-solid" fill="currentColor" d="M13.433 2a1 1 0 0 1 .824.448 18 18 0 0 1 0 19.104 1 1 0 0 1-.824.448h-2.866a1 1 0 0 1-.824-.448 18 18 0 0 1 0-19.104A1 1 0 0 1 10.567 2z" />
      <path className="la-lens-convex__fx-out" pathLength={1} d="M17.9 6L21.2 8.5" />
      <path className="la-lens-convex__fx-out" pathLength={1} d="M19.5 12H20.8" />
      <path className="la-lens-convex__fx-out" pathLength={1} d="M17.9 18L21.2 15.5" />
      <path className="la-lens-convex__fx-flame" fill="currentColor" stroke="none" d="M25.7 6c.4 2.7 3.2 3.8 3.2 6.7a3.2 3.2 0 0 1-6.4 0c0-1.6.7-2.6 1.5-3.5.2.9.5 1.4 1 1.6.4-2-.1-3.7 1-5.3z" />
    </svg>
  )
}

export default LensConvexIcon
