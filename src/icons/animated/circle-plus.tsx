import type { SVGProps } from 'react'

export interface CirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Expanded: like an accordion's expand button, the plus's upright winds back a little, then falls a quarter turn
// clockwise about the centre, faster and faster, and stops dead flat on the crossbar, so the button reads "−"
// (circle-minus, its twin); it holds while the section is open, then swings back up. The crossbar and the ring hold
// still. The fall arrives at full speed so the two bars spend no time nearly overlapping.
const css = `
.la-circle-plus .la-circle-plus__upright { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-plus:hover .la-circle-plus__upright, .la-circle-plus.la-on .la-circle-plus__upright { animation: la-circle-plus-fold 1s both; }
@keyframes la-circle-plus-fold {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.5, 0, .9, .45); }
  30%, 62% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.15, .65, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-plus .la-circle-plus__upright { animation: none !important; } }
`

export function CirclePlusIcon({ size = 24, animate, className, ...props }: CirclePlusIconProps) {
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
      className={`la-circle-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8" />
      <path className="la-circle-plus__upright" d="M12 8v8" />
    </svg>
  )
}

export default CirclePlusIcon
