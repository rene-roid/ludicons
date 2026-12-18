import type { SVGProps } from 'react'

export interface CircleMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Collapsed: circle-plus's fold the other way: like an accordion's collapse button, a copy of the minus lying exactly
// on it springs up a quarter turn anticlockwise about the centre, fast off the line and slowing as it stands upright,
// so the button reads "+" (circle-plus, its twin); it holds while the section is closed, then falls back down, faster
// and faster, and stops dead on the minus, where it is hidden again. The minus and the ring hold still. There is no
// wind-back: a copy turning a few degrees off the minus read as one wedge-shaped bar.
const css = `
.la-circle-minus .la-circle-minus__fx-upright { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-circle-minus:hover .la-circle-minus__fx-upright, .la-circle-minus.la-on .la-circle-minus__fx-upright { animation: la-circle-minus-raise 1s both; }
@keyframes la-circle-minus-raise {
  0% { transform: none; opacity: 0; animation-timing-function: ease-in-out; }
  0.1%, 12% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.15, .65, .3, 1); }
  32%, 62% { transform: rotate(-90deg); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .45); }
  80%, 99.9% { transform: none; opacity: 1; }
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
