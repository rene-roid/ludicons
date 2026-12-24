import { type SVGProps, useId } from 'react'

export interface EjectIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out it comes: the triangle is pressed down onto the bar, which goes solid; then it is pushed back up and the
// load goes with it, up through the triangle and out of its tip.
const css = `
.la-eject .la-eject__fx-ink { opacity: 0; }
.la-eject:hover .la-eject__go, .la-eject.la-on .la-eject__go { animation: la-eject-go 0.9s both; }
.la-eject:hover .la-eject__bar, .la-eject.la-on .la-eject__bar { animation: la-eject-bar 0.9s both; }
.la-eject:hover .la-eject__window, .la-eject.la-on .la-eject__window { animation: la-eject-window 0.9s both; }
.la-eject:hover .la-eject__fx-ink, .la-eject.la-on .la-eject__fx-ink { animation: la-eject-ink 0.9s both; }
@keyframes la-eject-go {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.89%, 25.56% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.78% { transform: translate(0px, -1px); animation-timing-function: linear; }
  57.78% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.44%, 100% { transform: none; }
}
@keyframes la-eject-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.89%, 25.56% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.22%, 100% { transform: none; }
}
@keyframes la-eject-window {
  0% { transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  12.22% { transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.11%, 25.56% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .9); }
  41.11% { transform: translate(0px, -13px); animation-timing-function: linear; }
  52.22% { transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.56% { transform: translate(0px, -29px); animation-timing-function: steps(1, end); }
  76.11%, 100% { transform: none; }
}
@keyframes la-eject-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.22% { opacity: 1; animation-timing-function: steps(1, end); }
  75.56%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-eject .la-eject__go, .la-eject .la-eject__bar, .la-eject .la-eject__window, .la-eject .la-eject__fx-ink { animation: none !important; } }
`

export function EjectIcon({ size = 24, animate, className, ...props }: EjectIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const loadId = `la-eject-load-${uid}`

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
      className={`la-eject${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={loadId}>
          <path className="la-eject__window" d="M0 15h24v14H0z" />
        </clipPath>
      </defs>
      <path className="la-eject__go" d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z" />
      <rect className="la-eject__bar" x="3" y="17" width="18" height="4" rx="1" />
      <g clipPath={`url(#${loadId})`}>
        <g className="la-eject__go">
          <path className="la-eject__fx-ink" fill="currentColor" d="M4 13a1 1 0 0 1-.72-1.695l7.257-7.668a2 2 0 0 1 2.926 0l7.256 7.668A1 1 0 0 1 20 13z" />
        </g>
        <g className="la-eject__bar">
          <path className="la-eject__fx-ink" fill="currentColor" d="M4 17h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z" />
        </g>
      </g>
    </svg>
  )
}

export default EjectIcon
