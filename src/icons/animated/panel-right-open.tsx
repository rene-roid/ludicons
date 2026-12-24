import { type SVGProps, useId } from 'react'

export interface PanelRightOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open: the chevron and the divider go back to the right wall, then the chevron pushes the way it points and the panel comes out
// behind it, solid; it holds for a beat, and the ink sinks out of it. Same timing as panel-right.
const css = `
.la-panel-right-open .la-panel-right-open__fx-ink { opacity: 0; }
.la-panel-right-open:hover .la-panel-right-open__divider, .la-panel-right-open.la-on .la-panel-right-open__divider { animation: la-panel-right-open-divider 0.84s both; }
.la-panel-right-open:hover .la-panel-right-open__chevron, .la-panel-right-open.la-on .la-panel-right-open__chevron { animation: la-panel-right-open-chevron 0.84s both; }
.la-panel-right-open:hover .la-panel-right-open__fx-ink, .la-panel-right-open.la-on .la-panel-right-open__fx-ink { animation: la-panel-right-open-ink 0.84s both; }
@keyframes la-panel-right-open-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 100% { transform: none; }
}
@keyframes la-panel-right-open-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.05%, 100% { transform: none; }
}
@keyframes la-panel-right-open-ink {
  0% { opacity: 0; transform: translate(6px, 0px); animation-timing-function: steps(1, end); }
  29.64% { opacity: 1; transform: translate(6px, 0px); animation-timing-function: linear; }
  29.76% { opacity: 1; transform: translate(6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: translate(6px, 0px); animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 0; transform: translate(6px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-right-open .la-panel-right-open__divider, .la-panel-right-open .la-panel-right-open__chevron, .la-panel-right-open .la-panel-right-open__fx-ink { animation: none !important; } }
`

export function PanelRightOpenIcon({ size = 24, animate, className, ...props }: PanelRightOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallId = `la-panel-right-open-wall-${uid}`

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
      className={`la-panel-right-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-panel-right-open__fx-ink" fill="currentColor" stroke="none" d="M15 3h6v18h-6z" />
        <path className="la-panel-right-open__divider" d="M15 3v18" />
      </g>
      <path className="la-panel-right-open__chevron" d="m10 15-3-3 3-3" />
    </svg>
  )
}

export default PanelRightOpenIcon
