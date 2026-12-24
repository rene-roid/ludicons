import { type SVGProps, useId } from 'react'

export interface PanelRightDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hide and show: the dashes run along the divider while the panel slides shut against the right wall, and run on as it slides back open.
// A stand-in line carries the same dash pattern (it repeats every 5 units), so both handoffs are exact; the clip keeps it inside the frame's corners.
const css = `
.la-panel-right-dashed .la-panel-right-dashed__fx-line { opacity: 0; }
.la-panel-right-dashed:hover .la-panel-right-dashed__dashes, .la-panel-right-dashed.la-on .la-panel-right-dashed__dashes { animation: la-panel-right-dashed-dashes 0.86s both; }
.la-panel-right-dashed:hover .la-panel-right-dashed__fx-line, .la-panel-right-dashed.la-on .la-panel-right-dashed__fx-line { animation: la-panel-right-dashed-line 0.86s both; }
.la-panel-right-dashed:hover .la-panel-right-dashed__panel, .la-panel-right-dashed.la-on .la-panel-right-dashed__panel { animation: la-panel-right-dashed-panel 0.86s both; }
@keyframes la-panel-right-dashed-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.67%, 100% { opacity: 1; }
}
@keyframes la-panel-right-dashed-line {
  0% { opacity: 1; stroke-dasharray: .99 4.01; stroke-dashoffset: -1.005; animation-timing-function: cubic-bezier(.4, .2, .4, 1); }
  97.67% { opacity: 1; stroke-dasharray: .99 4.01; stroke-dashoffset: -26.005; animation-timing-function: steps(1, end); }
  97.79%, 100% { opacity: 0; stroke-dasharray: .99 4.01; stroke-dashoffset: -26.005; }
}
@keyframes la-panel-right-dashed-panel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.4%, 40.7% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-right-dashed .la-panel-right-dashed__dashes, .la-panel-right-dashed .la-panel-right-dashed__fx-line, .la-panel-right-dashed .la-panel-right-dashed__panel { animation: none !important; } }
`

export function PanelRightDashedIcon({ size = 24, animate, className, ...props }: PanelRightDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-right-dashed-frame-${uid}`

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
      className={`la-panel-right-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-panel-right-dashed__dashes">
        <path d="M15 14v1" />
        <path d="M15 19v2" />
        <path d="M15 3v2" />
        <path d="M15 9v1" />
      </g>
      <g clipPath={`url(#${frameId})`}>
        <g className="la-panel-right-dashed__panel">
          <path className="la-panel-right-dashed__fx-line" d="M15 3v18" />
        </g>
      </g>
    </svg>
  )
}

export default PanelRightDashedIcon
