import { type SVGProps, useId } from 'react'

export interface PanelLeftOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open: the chevron and the divider go back to the left wall, then the chevron pushes the way it points and the panel comes out
// behind it, solid; it holds for a beat, and the ink sinks out of it. Same timing as panel-left.
const css = `
.la-panel-left-open .la-panel-left-open__fx-ink { opacity: 0; }
.la-panel-left-open:hover .la-panel-left-open__divider, .la-panel-left-open.la-on .la-panel-left-open__divider { animation: la-panel-left-open-divider 0.84s both; }
.la-panel-left-open:hover .la-panel-left-open__chevron, .la-panel-left-open.la-on .la-panel-left-open__chevron { animation: la-panel-left-open-chevron 0.84s both; }
.la-panel-left-open:hover .la-panel-left-open__fx-ink, .la-panel-left-open.la-on .la-panel-left-open__fx-ink { animation: la-panel-left-open-ink 0.84s both; }
@keyframes la-panel-left-open-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 100% { transform: none; }
}
@keyframes la-panel-left-open-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.24%, 29.76% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { transform: translate(1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.05%, 100% { transform: none; }
}
@keyframes la-panel-left-open-ink {
  0% { opacity: 0; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  29.64% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: linear; }
  29.76% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52.38%, 70.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: translate(-6px, 0px); animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 0; transform: translate(-6px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left-open .la-panel-left-open__divider, .la-panel-left-open .la-panel-left-open__chevron, .la-panel-left-open .la-panel-left-open__fx-ink { animation: none !important; } }
`

export function PanelLeftOpenIcon({ size = 24, animate, className, ...props }: PanelLeftOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallId = `la-panel-left-open-wall-${uid}`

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
      className={`la-panel-left-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-panel-left-open__fx-ink" fill="currentColor" stroke="none" d="M3 3h6v18H3z" />
        <path className="la-panel-left-open__divider" d="M9 3v18" />
      </g>
      <path className="la-panel-left-open__chevron" d="m14 9 3 3-3 3" />
    </svg>
  )
}

export default PanelLeftOpenIcon
