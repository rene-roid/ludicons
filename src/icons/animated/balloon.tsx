import type { SVGProps } from 'react'

export interface BalloonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pop!: the balloon is over-inflated, straining and trembling as it swells past its size, then bursts:
// it vanishes in a ring of burst lines while the string jumps, and a new one is blown back up from the knot
// in two breaths, swelling a touch past full and settling.
const css = `
.la-balloon .la-balloon__body { transform-box: view-box; transform-origin: 12px 16px; }
.la-balloon .la-balloon__string { transform-box: view-box; transform-origin: 17px 22px; }
.la-balloon .la-balloon__fx-burst { opacity: 0; }
.la-balloon:hover .la-balloon__body, .la-balloon.la-on .la-balloon__body { animation: la-balloon-pop 1.1s both; }
.la-balloon:hover .la-balloon__string, .la-balloon.la-on .la-balloon__string { animation: la-balloon-jump 1.1s both; }
.la-balloon:hover .la-balloon__fx-burst, .la-balloon.la-on .la-balloon__fx-burst { animation: la-balloon-burst 1.1s ease-out both; }
@keyframes la-balloon-pop {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  8% { opacity: 1; transform: scale(1.04, 1.02); animation-timing-function: ease-in-out; }
  12% { opacity: 1; transform: scale(1.02, 1.03); animation-timing-function: ease-in-out; }
  16% { opacity: 1; transform: scale(1.07, 1.03); animation-timing-function: ease-in-out; }
  20% { opacity: 1; transform: scale(1.05, 1.04); animation-timing-function: ease-in-out; }
  25% { opacity: 1; transform: scale(1.11, 1.04); animation-timing-function: steps(1, end); }
  26%, 37% { opacity: 0; transform: scale(.08); animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: scale(.08); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: scale(.62); animation-timing-function: ease-in-out; }
  55% { opacity: 1; transform: scale(.58); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { opacity: 1; transform: scale(1.06, 1.03); animation-timing-function: ease-in-out; }
  75% { opacity: 1; transform: scale(.97); animation-timing-function: ease-in-out; }
  83% { opacity: 1; transform: scale(1.02, .99); animation-timing-function: ease-in-out; }
  91%, 100% { opacity: 1; transform: none; }
}
@keyframes la-balloon-jump {
  0%, 25% { transform: none; animation-timing-function: ease-out; }
  29% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  33% { transform: rotate(6deg); animation-timing-function: ease-in-out; }
  37% { transform: rotate(-2deg); animation-timing-function: ease-in-out; }
  40%, 100% { transform: none; }
}
@keyframes la-balloon-burst {
  0%, 25% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26% { opacity: 1; }
  31% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  42%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-balloon .la-balloon__body, .la-balloon .la-balloon__string, .la-balloon .la-balloon__fx-burst { animation: none !important; } }
`

export function BalloonIcon({ size = 24, animate, className, ...props }: BalloonIconProps) {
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
      className={`la-balloon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-balloon__string" d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1" />
      <g className="la-balloon__body">
        <path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0" />
        <path d="M12 6a2 2 0 0 1 2 2" />
      </g>
      <path className="la-balloon__fx-burst" pathLength={1} strokeWidth={1.5} d="M5.4 8H3.4" />
      <path className="la-balloon__fx-burst" pathLength={1} strokeWidth={1.5} d="M18.6 8h2" />
      <path className="la-balloon__fx-burst" pathLength={1} strokeWidth={1.5} d="M7.3 3.3 5.9 1.9" />
      <path className="la-balloon__fx-burst" pathLength={1} strokeWidth={1.5} d="m16.7 3.3 1.4-1.4" />
      <path className="la-balloon__fx-burst" pathLength={1} strokeWidth={1.5} d="m7.3 12.7-1.4 1.4" />
      <path className="la-balloon__fx-burst" pathLength={1} strokeWidth={1.5} d="m16.7 12.7 1.4 1.4" />
    </svg>
  )
}

export default BalloonIcon
