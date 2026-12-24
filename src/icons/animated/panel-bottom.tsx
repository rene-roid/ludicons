import { type SVGProps, useId } from 'react'

export interface PanelBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The panel is toggled: the divider drops to the floor and the panel is gone, then it comes back up with the
// panel solid under it; it holds for a beat, and the ink sinks out of it.
const css = `
.la-panel-bottom .la-panel-bottom__fx-ink { opacity: 0; }
.la-panel-bottom:hover .la-panel-bottom__divider, .la-panel-bottom.la-on .la-panel-bottom__divider { animation: la-panel-bottom-divider 0.84s both; }
.la-panel-bottom:hover .la-panel-bottom__fx-ink, .la-panel-bottom.la-on .la-panel-bottom__fx-ink { animation: la-panel-bottom-ink 0.84s both; }
@keyframes la-panel-bottom-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 100% { transform: none; }
}
@keyframes la-panel-bottom-ink {
  0% { opacity: 0; transform: translate(0px, 6px); animation-timing-function: steps(1, end); }
  29.64% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: linear; }
  29.76% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 0; transform: translate(0px, 6px); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom .la-panel-bottom__divider, .la-panel-bottom .la-panel-bottom__fx-ink { animation: none !important; } }
`

export function PanelBottomIcon({ size = 24, animate, className, ...props }: PanelBottomIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallId = `la-panel-bottom-wall-${uid}`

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
      className={`la-panel-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-panel-bottom__fx-ink" fill="currentColor" stroke="none" d="M3 15h18v6H3z" />
        <path className="la-panel-bottom__divider" d="M3 15h18" />
      </g>
    </svg>
  )
}

export default PanelBottomIcon
