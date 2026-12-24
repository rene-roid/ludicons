import { type SVGProps, useId } from 'react'

export interface HexagonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Like an iris: the space inside turns by one side as it closes in to the centre, until the hexagon is solid; it
// holds for a beat and turns open again, on round to the next side.
const css = `
.la-hexagon .la-hexagon__space { transform-box: view-box; transform-origin: 12px 12px; }
.la-hexagon .la-hexagon__fx-solid { opacity: 0; }
.la-hexagon:hover .la-hexagon__fx-solid, .la-hexagon.la-on .la-hexagon__fx-solid { animation: la-hexagon-solid 0.9s both; }
.la-hexagon:hover .la-hexagon__space, .la-hexagon.la-on .la-hexagon__space { animation: la-hexagon-space 0.9s both; }
@keyframes la-hexagon-solid {
  0% { ; opacity: 1; animation-timing-function: linear; }
  100% { ; opacity: 1; }
}
@keyframes la-hexagon-space {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78%, 52.22% { transform: rotate(60deg) scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56% { transform: rotate(120deg); animation-timing-function: steps(1, end); }
  95.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hexagon .la-hexagon__fx-solid, .la-hexagon .la-hexagon__space { animation: none !important; } }
`

export function HexagonIcon({ size = 24, animate, className, ...props }: HexagonIconProps) {
  const id = `la-hexagon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hexagon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-space`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-hexagon__space" fill="#000" stroke="none" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
        </mask>
      </defs>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
      <g mask={`url(#${id}-space)`}>
        <path className="la-hexagon__fx-solid" fill="currentColor" stroke="none" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
      </g>
    </svg>
  )
}

export default HexagonIcon
