import type { SVGProps } from 'react'

export interface TorusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ring turns: it tips away until it is seen almost from the side, then swings up to face you, hole wide open, and lies
// back down to where it was.
const css = `
.la-torus:hover .la-torus__rim, .la-torus.la-on .la-torus__rim { animation: la-torus-rim 0.95s both; }
.la-torus:hover .la-torus__hole, .la-torus.la-on .la-torus__hole { animation: la-torus-hole 0.95s both; }
@keyframes la-torus-rim {
  0% { cy: 12.5px; ry: 8.5px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 28% { cy: 13px; ry: 6px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 68% { cy: 12px; ry: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { cy: 12.5px; ry: 8.5px; }
}
@keyframes la-torus-hole {
  0% { cy: 11px; rx: 3px; ry: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 28% { cy: 11.2px; rx: 3px; ry: .8px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 68% { cy: 12px; rx: 4.5px; ry: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { cy: 11px; rx: 3px; ry: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-torus .la-torus__rim, .la-torus .la-torus__hole { animation: none !important; } }
`

export function TorusIcon({ size = 24, animate, className, ...props }: TorusIconProps) {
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
      className={`la-torus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <ellipse className="la-torus__hole" cx="12" cy="11" rx="3" ry="2" />
      <ellipse className="la-torus__rim" cx="12" cy="12.5" rx="10" ry="8.5" />
    </svg>
  )
}

export default TorusIcon
