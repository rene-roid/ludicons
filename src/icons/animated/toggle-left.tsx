import { type SVGProps, useId } from 'react'

export interface ToggleLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on and off: the knob flicks across to the right and the track fills solid behind it, the knob white
// on it; it holds, then the knob slides home and the track empties.
const css = `
.la-toggle-left .la-toggle-left__fx-ink { opacity: 0; }
.la-toggle-left:hover .la-toggle-left__knob, .la-toggle-left.la-on .la-toggle-left__knob { animation: la-toggle-left-knob 0.88s both; }
.la-toggle-left:hover .la-toggle-left__level, .la-toggle-left.la-on .la-toggle-left__level { animation: la-toggle-left-level 0.88s both; }
.la-toggle-left:hover .la-toggle-left__fx-ink, .la-toggle-left.la-on .la-toggle-left__fx-ink { animation: la-toggle-left-show 0.88s both; }
@keyframes la-toggle-left-knob {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27%, 63.64% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.18%, 100% { transform: none; }
}
@keyframes la-toggle-left-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27%, 63.64% { transform: translateX(25px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.18%, 100% { transform: none; }
}
@keyframes la-toggle-left-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  97.73%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-toggle-left .la-toggle-left__knob, .la-toggle-left .la-toggle-left__level, .la-toggle-left .la-toggle-left__fx-ink { animation: none !important; } }
`

export function ToggleLeftIcon({ size = 24, animate, className, ...props }: ToggleLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const onId = `la-toggle-left-on-${uid}`
  const offId = `la-toggle-left-off-${uid}`
  const cutId = `la-toggle-left-cut-${uid}`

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
      className={`la-toggle-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={onId}>
          <path className="la-toggle-left__level" d="M-26 0h26v24h-26z" />
        </clipPath>
        <clipPath id={offId}>
          <path className="la-toggle-left__level" d="M0 0h52v24H0zM-78 0h52v24h-52z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <rect width="20" height="14" x="2" y="5" rx="7" fill="#fff" stroke="#fff" />
          <circle className="la-toggle-left__knob" cx="9" cy="12" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${offId})`}>
        <circle className="la-toggle-left__knob" cx="9" cy="12" r="3" />
      </g>
      <g clipPath={`url(#${onId})`}>
        <path className="la-toggle-left__fx-ink" fill="currentColor" stroke="none" mask={`url(#${cutId})`} d="M0 0h24v24H0z" />
      </g>
      <rect width="20" height="14" x="2" y="5" rx="7" />
    </svg>
  )
}

export default ToggleLeftIcon
