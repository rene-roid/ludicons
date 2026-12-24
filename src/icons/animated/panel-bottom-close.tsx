import { type SVGProps, useId } from 'react'

export interface PanelBottomCloseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Close: the panel fills up solid while the chevron draws back, then the chevron pushes the way it points and shuts the panel
// against the bottom edge; it stays shut for a beat, and divider and chevron come back.
const css = `
.la-panel-bottom-close .la-panel-bottom-close__fx-ink { opacity: 0; }
.la-panel-bottom-close:hover .la-panel-bottom-close__divider, .la-panel-bottom-close.la-on .la-panel-bottom-close__divider { animation: la-panel-bottom-close-divider 0.84s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__chevron, .la-panel-bottom-close.la-on .la-panel-bottom-close__chevron { animation: la-panel-bottom-close-chevron 0.84s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__fx-ink, .la-panel-bottom-close.la-on .la-panel-bottom-close__fx-ink { animation: la-panel-bottom-close-ink 0.84s both; }
@keyframes la-panel-bottom-close-divider {
  0%, 26.19% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.29%, 57.14% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  88.1%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.24%, 26.19% { transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.29%, 57.14% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  88.1%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-ink {
  0% { opacity: 0; transform: translate(0px, 6px); animation-timing-function: steps(1, end); }
  0.12% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.86%, 26.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.29% { opacity: 1; transform: translate(0px, 6px); animation-timing-function: steps(1, end); }
  39.88%, 100% { opacity: 0; transform: translate(0px, 6px); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-close .la-panel-bottom-close__divider, .la-panel-bottom-close .la-panel-bottom-close__chevron, .la-panel-bottom-close .la-panel-bottom-close__fx-ink { animation: none !important; } }
`

export function PanelBottomCloseIcon({ size = 24, animate, className, ...props }: PanelBottomCloseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wallId = `la-panel-bottom-close-wall-${uid}`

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
      className={`la-panel-bottom-close${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <path className="la-panel-bottom-close__fx-ink" fill="currentColor" stroke="none" d="M3 15h18v6H3z" />
        <path className="la-panel-bottom-close__divider" d="M3 15h18" />
      </g>
      <path className="la-panel-bottom-close__chevron" d="m15 8-3 3-3-3" />
    </svg>
  )
}

export default PanelBottomCloseIcon
