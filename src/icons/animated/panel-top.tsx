import { type SVGProps, useId } from 'react'

export interface PanelTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The panel is toggled: the divider lifts to the top edge and the panel is gone, then it comes back down with the
// panel solid above it; it holds for a beat, and the ink draws up out of it. Same moves as panel-bottom.
const css = `
.la-panel-top .la-panel-top__fx-ink { opacity: 0; }
.la-panel-top:hover .la-panel-top__divider, .la-panel-top.la-on .la-panel-top__divider { animation: la-panel-top-divider 0.84s both; }
.la-panel-top:hover .la-panel-top__fx-ink, .la-panel-top.la-on .la-panel-top__fx-ink { animation: la-panel-top-ink 0.84s both; }
@keyframes la-panel-top-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 100% { transform: none; }
}
@keyframes la-panel-top-ink {
  0% { opacity: 0; transform: translateY(-6px); animation-timing-function: steps(1, end); }
  29.76% { opacity: 1; transform: translateY(-6px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: translateY(-6px); animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 0; transform: translateY(-6px); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top .la-panel-top__divider, .la-panel-top .la-panel-top__fx-ink { animation: none !important; } }
`

export function PanelTopIcon({ size = 24, animate, className, ...props }: PanelTopIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-top-frame-${uid}`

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
      className={`la-panel-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g clipPath={`url(#${frameId})`}>
        <rect className="la-panel-top__fx-ink" x="3" y="3" width="18" height="6" fill="currentColor" stroke="none" />
        <path className="la-panel-top__divider" d="M3 9h18" />
      </g>
    </svg>
  )
}

export default PanelTopIcon
