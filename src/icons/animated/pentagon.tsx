import { type SVGProps, useId } from 'react'

export interface PentagonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like an iris, as hexagon: the space inside turns by one side as it closes in to the centre, until the pentagon is solid; it holds
// for a beat and turns open again, on round to the next side.
const css = `
.la-pentagon .la-pentagon__space { transform-box: view-box; transform-origin: 12px 12.45px; }
.la-pentagon .la-pentagon__fx-solid { opacity: 0; }
.la-pentagon:hover .la-pentagon__fx-solid, .la-pentagon.la-on .la-pentagon__fx-solid { animation: la-pentagon-fx-solid 0.9s both; }
.la-pentagon:hover .la-pentagon__space, .la-pentagon.la-on .la-pentagon__space { animation: la-pentagon-space 0.9s both; }
@keyframes la-pentagon-fx-solid {
  0%, 100% { opacity: 1; }
}
@keyframes la-pentagon-space {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78%, 52.22% { transform: rotate(72deg) scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56% { transform: rotate(144deg); animation-timing-function: steps(1, end); }
  95.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pentagon .la-pentagon__fx-solid, .la-pentagon .la-pentagon__space { animation: none !important; } }
`

export function PentagonIcon({ size = 24, animate, className, ...props }: PentagonIconProps) {
  const id = `la-pentagon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-pentagon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-space`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-pentagon__space" fill="#000" stroke="none" d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" />
        </mask>
      </defs>
      <path d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" />
      <g mask={`url(#${id}-space)`}>
        <path className="la-pentagon__fx-solid" fill="currentColor" stroke="none" d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" />
      </g>
    </svg>
  )
}

export default PentagonIcon
