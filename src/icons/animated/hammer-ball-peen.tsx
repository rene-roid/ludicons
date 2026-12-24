import type { SVGProps } from 'react'

export interface HammerBallPeenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Panel beating: the hammer is raised over a strip of sheet metal with a dent bulging up in it; the first blow knocks the
// dent half flat and the second knocks it flat, and sparks fly off the metal at each blow.
const css = `
.la-hammer-ball-peen .la-hammer-ball-peen__hammer { transform-box: view-box; transform-origin: 3.6px 20.4px; }
.la-hammer-ball-peen .la-hammer-ball-peen__fx-metal { opacity: 0; }
.la-hammer-ball-peen .la-hammer-ball-peen__fx-spark { opacity: 0; }
.la-hammer-ball-peen:hover .la-hammer-ball-peen__hammer, .la-hammer-ball-peen.la-on .la-hammer-ball-peen__hammer { animation: la-hammer-ball-peen-hammer 1.15s both; }
.la-hammer-ball-peen:hover .la-hammer-ball-peen__fx-metal, .la-hammer-ball-peen.la-on .la-hammer-ball-peen__fx-metal { animation: la-hammer-ball-peen-fx-metal 1.15s both; }
.la-hammer-ball-peen:hover .la-hammer-ball-peen__fx-spark, .la-hammer-ball-peen.la-on .la-hammer-ball-peen__fx-spark { animation: la-hammer-ball-peen-fx-spark 1.15s both; }
@keyframes la-hammer-ball-peen-hammer {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.78% { transform: translate(0px, 0px) rotate(-9deg); }
  20% { transform: translate(0px, 0px) rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.57% { transform: translate(-1.5px, -5.59px) rotate(30deg); animation-timing-function: linear; }
  33.91% { transform: translate(-1.5px, -5.59px) rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.96% { transform: translate(0px, 0px) rotate(-8deg); }
  51.3% { transform: translate(0px, 0px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.87% { transform: translate(-1.22px, -6.6px) rotate(36deg); animation-timing-function: linear; }
  69.57% { transform: translate(-1.22px, -6.6px) rotate(36deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57% { transform: none; }
  100% { transform: none; }
}
@keyframes la-hammer-ball-peen-fx-metal {
  0% { opacity: 0; d: path("M12.5 20H18C18.8 20 19.2 17.5 20 17.5S21.2 20 22 20H22.75"); animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; d: path("M12.5 20H18C18.8 20 19.2 17.5 20 17.5S21.2 20 22 20H22.75"); }
  28.26% { opacity: 1; d: path("M12.5 20H18C18.8 20 19.2 17.5 20 17.5S21.2 20 22 20H22.75"); animation-timing-function: linear; }
  30% { opacity: 1; d: path("M12.5 20H18C18.8 20 19.2 18.65 20 18.65S21.2 20 22 20H22.75"); }
  59.57% { opacity: 1; d: path("M12.5 20H18C18.8 20 19.2 18.65 20 18.65S21.2 20 22 20H22.75"); animation-timing-function: linear; }
  61.3% { opacity: 1; d: path("M12.5 20H18C18.8 20 19.2 20 20 20S21.2 20 22 20H22.75"); animation-timing-function: steps(1, end); }
  80.87% { opacity: 0; d: path("M12.5 20H18C18.8 20 19.2 20 20 20S21.2 20 22 20H22.75"); }
  100% { opacity: 0; d: path("M12.5 20H18C18.8 20 19.2 20 20 20S21.2 20 22 20H22.75"); }
}
@keyframes la-hammer-ball-peen-fx-spark {
  0%, 29.57%, 60.87% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  29.58%, 60.88% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  36%, 67.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  42%, 74%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-hammer-ball-peen .la-hammer-ball-peen__hammer, .la-hammer-ball-peen .la-hammer-ball-peen__fx-metal, .la-hammer-ball-peen .la-hammer-ball-peen__fx-spark { animation: none !important; } }
`

export function HammerBallPeenIcon({ size = 24, animate, className, ...props }: HammerBallPeenIconProps) {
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
      className={`la-hammer-ball-peen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hammer-ball-peen__hammer">
        <path d="m13 14-3-3" />
        <path d="m18 15 4-4" />
        <path d="m21.5 11.5-2.207-2.207A1 1 0 0 1 19 8.586V8a4 4 0 0 0-4-4h-.586a1 1 0 0 1-.707-.293l-1.086-1.086a1 1 0 1 0-3 3l1.086 1.086a1 1 0 0 1 .293.707v2.172a1 1 0 0 1-.293.707l-8.086 8.086a1 1 0 0 0 3 3.002l9.027-9.028a1.205 1.205 0 0 1 1.704 0L18.5 14.5" />
      </g>
      <path className="la-hammer-ball-peen__fx-metal" d="M12.5 20H18C18.8 20 19.2 20 20 20S21.2 20 22 20H22.75" />
      <path className="la-hammer-ball-peen__fx-spark" pathLength={1} strokeWidth={1.5} d="M15.5 18.3 12.6 17.5" />
      <path className="la-hammer-ball-peen__fx-spark" pathLength={1} strokeWidth={1.5} d="M15.9 17.1 14.5 15.7" />
    </svg>
  )
}

export default HammerBallPeenIcon
