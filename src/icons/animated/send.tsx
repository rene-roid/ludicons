import { type SVGProps } from 'react'

export interface SendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent: the paper plane is drawn back and shoots off up and away into the distance with a trail behind it, and
// comes gliding back in from the other side to settle in its place.
const css = `
.la-send .la-send__plane { transform-box: view-box; transform-origin: 12px 12px; }
.la-send .la-send__fx-trail { opacity: 0; }
.la-send:hover .la-send__plane, .la-send.la-on .la-send__plane { animation: la-send-plane 1s both; }
.la-send:hover .la-send__fx-trail, .la-send.la-on .la-send__fx-trail { animation: la-send-fx-trail 1s both; }
@keyframes la-send-plane {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: translate(-1.4px, 1.4px) scale(0.92); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40% { transform: translate(9.5px, -9.5px) scale(0); animation-timing-function: steps(1, end); }
  40.1% { transform: translate(-9.5px, 9.5px) scale(0); animation-timing-function: cubic-bezier(.15, .6, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-send-fx-trail {
  0% { opacity: 0; stroke-dasharray: 0.6 3; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 0.6 3; stroke-dashoffset: 0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity: 1; stroke-dasharray: 0.6 3; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  57%, 100% { opacity: 0; stroke-dasharray: 0.6 3; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-send .la-send__plane, .la-send .la-send__fx-trail { animation: none !important; } }
`

export function SendIcon({ size = 24, animate, className, ...props }: SendIconProps) {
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
      className={`la-send${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-send__fx-trail" pathLength={1} d="M2.5 21.5 17 7" />
      <g className="la-send__plane">
        <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        <path d="M20.7 3.3 9.34 14.66" />
      </g>
    </svg>
  )
}

export default SendIcon
