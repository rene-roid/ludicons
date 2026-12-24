import { type SVGProps, useId } from 'react'

export interface VolleyballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A serve with spin: the ball turns round itself while its three outer panels colour in from the rim, and the colour
// draws back to the rim as it slows to a stop (as tennis-ball).
const css = `
.la-volleyball .la-volleyball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-volleyball .la-volleyball__fx-panel { transform-box: view-box; transform-origin: 19.4px 4.6px; transform: scale(0); }
.la-volleyball:hover .la-volleyball__ball, .la-volleyball.la-on .la-volleyball__ball { animation: la-volleyball-ball 1s both; }
.la-volleyball:hover .la-volleyball__fx-panel, .la-volleyball.la-on .la-volleyball__fx-panel { animation: la-volleyball-fx-panel 1s both; }
@keyframes la-volleyball-ball {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  94%, 98% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-volleyball-fx-panel {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 56% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-volleyball .la-volleyball__ball, .la-volleyball .la-volleyball__fx-panel { animation: none !important; } }
`

export function VolleyballIcon({ size = 24, animate, className, ...props }: VolleyballIconProps) {
  const id = `la-volleyball-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-volleyball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-panel`}>
          <path d="M12 2A13 13 0 0 0 11 7a16 16 0 0 1 10.98 4.362A10 10 0 0 0 12 2z" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-volleyball__ball">
        <g fill="currentColor" stroke="none">
          <g clipPath={`url(#${id}-panel)`}>
            <circle className="la-volleyball__fx-panel" cx="19.4" cy="4.6" r="9.2" />
          </g>
          <g transform="rotate(120 12 12)">
            <g clipPath={`url(#${id}-panel)`}>
              <circle className="la-volleyball__fx-panel" cx="19.4" cy="4.6" r="9.2" />
            </g>
          </g>
          <g transform="rotate(240 12 12)">
            <g clipPath={`url(#${id}-panel)`}>
              <circle className="la-volleyball__fx-panel" cx="19.4" cy="4.6" r="9.2" />
            </g>
          </g>
        </g>
        <path d="M11 7a16 16 20 0 1 10.98 4.362" />
        <path d="M12 12a13 13 0 0 1-8.66 5" />
        <path d="M16.83 13.634a16 16 0 0 1-9.267 7.328" />
        <path d="M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10" />
        <path d="M8.17 15.366a16 16 0 0 1-1.713-11.69" />
      </g>
    </svg>
  )
}

export default VolleyballIcon
