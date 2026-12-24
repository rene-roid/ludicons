import { type SVGProps, useId } from 'react'

export interface PanelLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The panel is toggled: the divider slides to the left wall and the panel is gone, then it comes back out with the
// panel solid behind it; it holds for a beat, and the ink sinks out of it.
const css = `
.la-panel-left .la-panel-left__fx-ink { opacity: 0; }
.la-panel-left:hover .la-panel-left__divider, .la-panel-left.la-on .la-panel-left__divider { animation: la-panel-left-divider 0.84s both; }
.la-panel-left:hover .la-panel-left__fx-ink, .la-panel-left.la-on .la-panel-left__fx-ink { animation: la-panel-left-ink 0.84s both; }
@keyframes la-panel-left-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 100% { transform: none; }
}
@keyframes la-panel-left-ink {
  0% { opacity: 0; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  29.64% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: linear; }
  29.76% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 0; transform: translate(-6px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left .la-panel-left__divider, .la-panel-left .la-panel-left__fx-ink { animation: none !important; } }
`

export function PanelLeftIcon({ size = 24, animate, className, ...props }: PanelLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallId = `la-panel-left-wall-${uid}`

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
      className={`la-panel-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-panel-left__fx-ink" fill="currentColor" stroke="none" d="M3 3h6v18H3z" />
        <path className="la-panel-left__divider" d="M9 3v18" />
      </g>
    </svg>
  )
}

export default PanelLeftIcon
