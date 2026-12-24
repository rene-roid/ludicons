import { type SVGProps, useId } from 'react'

export interface PanelBottomDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A hidden panel: the dashes of the divider run along the line while the panel slides shut against its wall,
// and they run on as it slides back out to its place.
const css = `
.la-panel-bottom-dashed .la-panel-bottom-dashed__fx-run { opacity: 0; }
.la-panel-bottom-dashed:hover .la-panel-bottom-dashed__slide, .la-panel-bottom-dashed.la-on .la-panel-bottom-dashed__slide { animation: la-panel-bottom-dashed-slide 0.86s both; }
.la-panel-bottom-dashed:hover .la-panel-bottom-dashed__dashes, .la-panel-bottom-dashed.la-on .la-panel-bottom-dashed__dashes { animation: la-panel-bottom-dashed-dashes 0.86s both; }
.la-panel-bottom-dashed:hover .la-panel-bottom-dashed__fx-run, .la-panel-bottom-dashed.la-on .la-panel-bottom-dashed__fx-run { animation: la-panel-bottom-dashed-run 0.86s both; }
@keyframes la-panel-bottom-dashed-slide {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.4%, 40.7% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.74%, 100% { transform: none; }
}
@keyframes la-panel-bottom-dashed-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.67%, 100% { opacity: 1; }
}
@keyframes la-panel-bottom-dashed-run {
  0% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .2, .4, 1); }
  97.67% { opacity: 1; stroke-dashoffset: -25; animation-timing-function: steps(1, end); }
  97.79%, 100% { opacity: 0; stroke-dashoffset: -25; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-dashed .la-panel-bottom-dashed__slide, .la-panel-bottom-dashed .la-panel-bottom-dashed__dashes, .la-panel-bottom-dashed .la-panel-bottom-dashed__fx-run { animation: none !important; } }
`

export function PanelBottomDashedIcon({ size = 24, animate, className, ...props }: PanelBottomDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallId = `la-panel-bottom-dashed-wall-${uid}`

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
      className={`la-panel-bottom-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={wallId}>
          <rect width="20" height="20" x="2" y="2" rx="3" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${wallId})`}>
        <g className="la-panel-bottom-dashed__slide">
          <g className="la-panel-bottom-dashed__dashes">
            <path d="M14 15h1" />
            <path d="M19 15h2" />
            <path d="M3 15h2" />
            <path d="M9 15h1" />
          </g>
          <path className="la-panel-bottom-dashed__fx-run" strokeDasharray="1 4" d="M4 15h17" />
        </g>
      </g>
    </svg>
  )
}

export default PanelBottomDashedIcon
