import { type SVGProps, useId } from 'react'

export interface ToggleRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched off and on again: the knob slides across to the left, then flicks back to the right and the track
// fills solid behind it, the knob white on it; it holds, then the ink runs on out of the track.
const css = `
.la-toggle-right .la-toggle-right__fx-ink { opacity: 0; }
.la-toggle-right:hover .la-toggle-right__knob, .la-toggle-right.la-on .la-toggle-right__knob { animation: la-toggle-right-knob 0.98s both; }
.la-toggle-right:hover .la-toggle-right__level, .la-toggle-right.la-on .la-toggle-right__level { animation: la-toggle-right-level 0.98s both; }
.la-toggle-right:hover .la-toggle-right__fx-ink, .la-toggle-right.la-on .la-toggle-right__fx-ink { animation: la-toggle-right-show 0.98s both; }
@keyframes la-toggle-right-knob {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 32.65% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.1%, 100% { transform: none; }
}
@keyframes la-toggle-right-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32.65% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.1%, 75.51% { transform: translateX(25px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { transform: translateX(51px); animation-timing-function: steps(1, end); }
  96.94%, 100% { transform: none; }
}
@keyframes la-toggle-right-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  97.96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-toggle-right .la-toggle-right__knob, .la-toggle-right .la-toggle-right__level, .la-toggle-right .la-toggle-right__fx-ink { animation: none !important; } }
`

export function ToggleRightIcon({ size = 24, animate, className, ...props }: ToggleRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const onId = `la-toggle-right-on-${uid}`
  const offId = `la-toggle-right-off-${uid}`
  const cutId = `la-toggle-right-cut-${uid}`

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
      className={`la-toggle-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={onId}>
          <path className="la-toggle-right__level" d="M-26 0h26v24h-26z" />
        </clipPath>
        <clipPath id={offId}>
          <path className="la-toggle-right__level" d="M0 0h52v24H0zM-78 0h52v24h-52z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <rect width="20" height="14" x="2" y="5" rx="7" fill="#fff" stroke="#fff" />
          <circle className="la-toggle-right__knob" cx="15" cy="12" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${offId})`}>
        <circle className="la-toggle-right__knob" cx="15" cy="12" r="3" />
      </g>
      <g clipPath={`url(#${onId})`}>
        <path className="la-toggle-right__fx-ink" fill="currentColor" stroke="none" mask={`url(#${cutId})`} d="M0 0h24v24H0z" />
      </g>
      <rect width="20" height="14" x="2" y="5" rx="7" />
    </svg>
  )
}

export default ToggleRightIcon
