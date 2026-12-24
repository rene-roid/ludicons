import type { SVGProps } from 'react'

export interface PencilLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written: the pencil goes to where the line starts, the line runs back into its point, and it is ruled again in one stroke;
// then the pencil swings home.
const css = `
.la-pencil-line .la-pencil-line__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-line:hover .la-pencil-line__pencil, .la-pencil-line.la-on .la-pencil-line__pencil { animation: la-pencil-line-pencil 1s both; }
.la-pencil-line:hover .la-pencil-line__line, .la-pencil-line.la-on .la-pencil-line__line { animation: la-pencil-line-line 1s both; }
@keyframes la-pencil-line-pencil {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 30% { transform: translate(10.4px, -.4px) rotate(-21deg) scale(.7); stroke-width: 2.86; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 65% { transform: translate(18px, -.4px) rotate(-47deg) scale(.7); stroke-width: 2.86; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-pencil-line-line {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23%, 30% { stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-line .la-pencil-line__pencil, .la-pencil-line .la-pencil-line__line { animation: none !important; } }
`

export function PencilLineIcon({ size = 24, animate, className, ...props }: PencilLineIconProps) {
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
      className={`la-pencil-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pencil-line__line" pathLength={1} d="M13 21h8" />
      <g className="la-pencil-line__pencil">
        <path d="m15 5 4 4" />
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </g>
    </svg>
  )
}

export default PencilLineIcon
