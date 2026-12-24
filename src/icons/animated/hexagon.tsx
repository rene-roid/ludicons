import { type SVGProps, useId } from 'react'

export interface HexagonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Six sides: the facets of the hexagon turn solid one after another, clockwise from the top, close up into one
// solid shape for a beat, and go out again in the same order.
const css = `
.la-hexagon .la-hexagon__fx-f0, .la-hexagon .la-hexagon__fx-f1, .la-hexagon .la-hexagon__fx-f2, .la-hexagon .la-hexagon__fx-f3, .la-hexagon .la-hexagon__fx-f4, .la-hexagon .la-hexagon__fx-f5 { opacity: 0; }
.la-hexagon:hover .la-hexagon__fx-f0, .la-hexagon.la-on .la-hexagon__fx-f0 { animation: la-hexagon-f0 0.86s both; }
.la-hexagon:hover .la-hexagon__fx-f1, .la-hexagon.la-on .la-hexagon__fx-f1 { animation: la-hexagon-f1 0.86s both; }
.la-hexagon:hover .la-hexagon__fx-f2, .la-hexagon.la-on .la-hexagon__fx-f2 { animation: la-hexagon-f2 0.86s both; }
.la-hexagon:hover .la-hexagon__fx-f3, .la-hexagon.la-on .la-hexagon__fx-f3 { animation: la-hexagon-f3 0.86s both; }
.la-hexagon:hover .la-hexagon__fx-f4, .la-hexagon.la-on .la-hexagon__fx-f4 { animation: la-hexagon-f4 0.86s both; }
.la-hexagon:hover .la-hexagon__fx-f5, .la-hexagon.la-on .la-hexagon__fx-f5 { animation: la-hexagon-f5 0.86s both; }
.la-hexagon:hover .la-hexagon__gaps, .la-hexagon.la-on .la-hexagon__gaps { animation: la-hexagon-gaps 0.86s both; }
@keyframes la-hexagon-f0 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.65% { opacity: 1; animation-timing-function: steps(1, end); }
  59.3%, 100% { opacity: 0; }
}
@keyframes la-hexagon-f1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.05% { opacity: 1; animation-timing-function: steps(1, end); }
  65.12%, 100% { opacity: 0; }
}
@keyframes la-hexagon-f2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.44% { opacity: 1; animation-timing-function: steps(1, end); }
  70.93%, 100% { opacity: 0; }
}
@keyframes la-hexagon-f3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.84% { opacity: 1; animation-timing-function: steps(1, end); }
  76.74%, 100% { opacity: 0; }
}
@keyframes la-hexagon-f4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.23% { opacity: 1; animation-timing-function: steps(1, end); }
  82.56%, 100% { opacity: 0; }
}
@keyframes la-hexagon-f5 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.63% { opacity: 1; animation-timing-function: steps(1, end); }
  88.37%, 100% { opacity: 0; }
}
@keyframes la-hexagon-gaps {
  0% { stroke-width: 1.6; animation-timing-function: linear; }
  38.37% { stroke-width: 1.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.84%, 59.3% { stroke-width: 0; animation-timing-function: steps(1, end); }
  59.42%, 100% { stroke-width: 1.6; }
}
@media (prefers-reduced-motion: reduce) { .la-hexagon .la-hexagon__fx-f0, .la-hexagon .la-hexagon__fx-f1, .la-hexagon .la-hexagon__fx-f2, .la-hexagon .la-hexagon__fx-f3, .la-hexagon .la-hexagon__fx-f4, .la-hexagon .la-hexagon__fx-f5, .la-hexagon .la-hexagon__gaps { animation: none !important; } }
`

export function HexagonIcon({ size = 24, animate, className, ...props }: HexagonIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const hexId = `la-hexagon-hex-${uid}`
  const facetsId = `la-hexagon-facets-${uid}`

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
        <clipPath id={hexId}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={facetsId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-hexagon__gaps" stroke="#000" strokeWidth="1.6" d="M12,-1L12,25M23.258,5.5L0.742,18.5M23.258,18.5L0.742,5.5" />
        </mask>
      </defs>
      <g clipPath={`url(#${hexId})`}>
        <g fill="currentColor" strokeWidth=".5" mask={`url(#${facetsId})`}>
          <path className="la-hexagon__fx-f0" d="M12 12L12,-1L23.258,5.5z" />
          <path className="la-hexagon__fx-f1" d="M12 12L23.258,5.5L23.258,18.5z" />
          <path className="la-hexagon__fx-f2" d="M12 12L23.258,18.5L12,25z" />
          <path className="la-hexagon__fx-f3" d="M12 12L12,25L0.742,18.5z" />
          <path className="la-hexagon__fx-f4" d="M12 12L0.742,18.5L0.742,5.5z" />
          <path className="la-hexagon__fx-f5" d="M12 12L0.742,5.5L12,-1z" />
        </g>
      </g>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />
    </svg>
  )
}

export default HexagonIcon
