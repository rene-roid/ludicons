import type { SVGProps } from 'react'

export interface SailboatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A gust: wind curls in from the left and hits the sail; the boat rocks back, then heels over hard and surges
// forward, leans on the wind for a beat and rights itself as it passes.
const css = `
.la-sailboat { overflow: visible; }
.la-sailboat__boat { transform-box: view-box; transform-origin: 12px 19px; }
.la-sailboat__fx-wind { opacity: 0; }
.la-sailboat:hover .la-sailboat__boat, .la-sailboat.la-on .la-sailboat__boat { animation: la-sailboat-boat 1.2s both; }
.la-sailboat:hover .la-sailboat__fx-wind, .la-sailboat.la-on .la-sailboat__fx-wind { animation: la-sailboat-wind 1.2s both; }
@keyframes la-sailboat-boat {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateX(-.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { transform: translate(.7px, -.8px) rotate(17deg); animation-timing-function: ease-in-out; }
  58% { transform: translate(.7px, -.8px) rotate(15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-sailboat-wind {
  0%, 4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  4.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; }
  60.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-sailboat .la-sailboat__boat, .la-sailboat .la-sailboat__fx-wind { animation: none !important; } }
`

export function SailboatIcon({ size = 24, animate, className, ...props }: SailboatIconProps) {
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
      className={`la-sailboat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sailboat__boat">
        <path d="M10 2v15" />
        <path d="M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z" />
        <path d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z" />
      </g>
      {/* the gust: blows in from the left, curls up against the sail and is gone */}
      <path className="la-sailboat__fx-wind" pathLength={1} d="M-8 8.5h8a2.6 2.6 0 1 0-2.4-3.6" />
    </svg>
  )
}

export default SailboatIcon
