import { type SVGProps, useId } from 'react'

export interface PanelTopDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hide and show: the dashes run along the divider while the panel slides shut against the top edge, and run on as it slides back open.
// A stand-in line carries the same dash pattern (it repeats every 5 units), so both handoffs are exact; the clip keeps it inside the frame's corners.
const css = `
.la-panel-top-dashed .la-panel-top-dashed__fx-line { opacity: 0; }
.la-panel-top-dashed:hover .la-panel-top-dashed__dashes, .la-panel-top-dashed.la-on .la-panel-top-dashed__dashes { animation: la-panel-top-dashed-dashes 0.86s both; }
.la-panel-top-dashed:hover .la-panel-top-dashed__fx-line, .la-panel-top-dashed.la-on .la-panel-top-dashed__fx-line { animation: la-panel-top-dashed-line 0.86s both; }
.la-panel-top-dashed:hover .la-panel-top-dashed__panel, .la-panel-top-dashed.la-on .la-panel-top-dashed__panel { animation: la-panel-top-dashed-panel 0.86s both; }
@keyframes la-panel-top-dashed-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.67%, 100% { opacity: 1; }
}
@keyframes la-panel-top-dashed-line {
  0% { opacity: 1; stroke-dasharray: .99 4.01; stroke-dashoffset: -1.005; animation-timing-function: cubic-bezier(.4, .2, .4, 1); }
  97.67% { opacity: 1; stroke-dasharray: .99 4.01; stroke-dashoffset: -26.005; animation-timing-function: steps(1, end); }
  97.79%, 100% { opacity: 0; stroke-dasharray: .99 4.01; stroke-dashoffset: -26.005; }
}
@keyframes la-panel-top-dashed-panel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.4%, 40.7% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top-dashed .la-panel-top-dashed__dashes, .la-panel-top-dashed .la-panel-top-dashed__fx-line, .la-panel-top-dashed .la-panel-top-dashed__panel { animation: none !important; } }
`

export function PanelTopDashedIcon({ size = 24, animate, className, ...props }: PanelTopDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-top-dashed-frame-${uid}`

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
      className={`la-panel-top-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-panel-top-dashed__dashes">
        <path d="M14 9h1" />
        <path d="M19 9h2" />
        <path d="M3 9h2" />
        <path d="M9 9h1" />
      </g>
      <g clipPath={`url(#${frameId})`}>
        <g className="la-panel-top-dashed__panel">
          <path className="la-panel-top-dashed__fx-line" d="M3 9h18" />
        </g>
      </g>
    </svg>
  )
}

export default PanelTopDashedIcon
