import type { SVGProps } from 'react'

export interface CircleMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapsed: circle-plus's fold the other way: like an accordion's collapse button, a copy of the minus lying exactly
// on it winds back a little, then swings a quarter turn anticlockwise about the centre and stands upright, so the
// button reads "+" (circle-plus, its twin); it holds while the section is closed, then folds back down onto the
// minus, where it is hidden again. The minus and the ring hold still.
const css = `
.la-circle-minus .la-circle-minus__fx-upright { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-circle-minus:hover .la-circle-minus__fx-upright, .la-circle-minus.la-on .la-circle-minus__fx-upright { animation: la-circle-minus-raise 1s both; }
@keyframes la-circle-minus-raise {
  0% { transform: none; opacity: 0; animation-timing-function: ease-in-out; }
  0.1% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  13% { transform: rotate(16deg); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  33%, 62% { transform: rotate(-90deg); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90%, 99.9% { transform: none; opacity: 1; }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-minus .la-circle-minus__fx-upright { animation: none !important; } }
`

export function CircleMinusIcon({ size = 24, animate, className, ...props }: CircleMinusIconProps) {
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
      className={`la-circle-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8" />
      <path className="la-circle-minus__fx-upright" d="M8 12h8" />
    </svg>
  )
}

export default CircleMinusIcon
