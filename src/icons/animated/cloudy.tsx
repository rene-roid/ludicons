import { type SVGProps, useId } from 'react'

export interface CloudyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It clouds over: the far cloud sinks away behind the near one until the sky is down to a single cloud, then rises out from behind
// it again, big puff first. The near cloud drifts up as the other goes and back down as it comes. A longer copy of the far cloud
// stands in while it moves, hidden wherever the near cloud is in front of it.
const css = `
.la-cloudy .la-cloudy__fx-far { opacity: 0; }
.la-cloudy:hover .la-cloudy__back, .la-cloudy.la-on .la-cloudy__back { animation: la-cloudy-hide 1.2s steps(1, end) both; }
.la-cloudy:hover .la-cloudy__fx-far, .la-cloudy.la-on .la-cloudy__fx-far { animation: la-cloudy-show 1.2s steps(1, end) both, la-cloudy-sink 1.2s both; }
.la-cloudy:hover .la-cloudy__near, .la-cloudy.la-on .la-cloudy__near { animation: la-cloudy-pass 1.2s both; }
@keyframes la-cloudy-hide {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-cloudy-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-cloudy-sink {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 46% { transform: translate(-2px, 6px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-cloudy-pass {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38%, 46% { transform: translate(0, -2px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloudy .la-cloudy__back, .la-cloudy .la-cloudy__fx-far, .la-cloudy .la-cloudy__near { animation: none !important; } }
`

export function CloudyIcon({ size = 24, animate, className, ...props }: CloudyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-cloudy-behind-${uid}`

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
      className={`la-cloudy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the far cloud is hidden wherever the near one is in front of it */}
        <mask id={behindId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <path className="la-cloudy__near" d="M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z" fill="black" stroke="none" />
        </mask>
      </defs>
      <path className="la-cloudy__near" d="M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z" />
      <path className="la-cloudy__back" d="M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61" />
      <g mask={`url(#${behindId})`}>
        <path className="la-cloudy__fx-far" d="M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.463 3.38" />
      </g>
    </svg>
  )
}

export default CloudyIcon
