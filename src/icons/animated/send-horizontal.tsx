import { type SVGProps } from 'react'

export interface SendHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent: the paper plane is drawn back and shoots off straight ahead into the distance with a trail behind it, and
// comes gliding back in from the other side to settle in its place.
const css = `
.la-send-horizontal .la-send-horizontal__plane { transform-box: view-box; transform-origin: 12px 12px; }
.la-send-horizontal .la-send-horizontal__fx-trail { opacity: 0; }
.la-send-horizontal:hover .la-send-horizontal__plane, .la-send-horizontal.la-on .la-send-horizontal__plane { animation: la-send-horizontal-plane 1s both; }
.la-send-horizontal:hover .la-send-horizontal__fx-trail, .la-send-horizontal.la-on .la-send-horizontal__fx-trail { animation: la-send-horizontal-fx-trail 1s both; }
@keyframes la-send-horizontal-plane {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: translate(-1.4px, 0px) scale(0.92); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40% { transform: translate(11.5px, 0px) scale(0); animation-timing-function: steps(1, end); }
  40.1% { transform: translate(-11.5px, 0px) scale(0); animation-timing-function: cubic-bezier(.15, .6, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-send-horizontal-fx-trail {
  0% { opacity: 0; stroke-dasharray: 0.6 3; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 0.6 3; stroke-dashoffset: 0.62; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity: 1; stroke-dasharray: 0.6 3; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  57%, 100% { opacity: 0; stroke-dasharray: 0.6 3; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-send-horizontal .la-send-horizontal__plane, .la-send-horizontal .la-send-horizontal__fx-trail { animation: none !important; } }
`

export function SendHorizontalIcon({ size = 24, animate, className, ...props }: SendHorizontalIconProps) {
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
      className={`la-send-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-send-horizontal__fx-trail" pathLength={1} d="M1.5 12h17" />
      <g className="la-send-horizontal__plane">
        <path d="M22 12H6" />
        <path d="M3.1 5.43a1 1 0 0 1 1.28-1.35l17 7a1 1 0 0 1 0 1.84l-17 7a1 1 0 0 1-1.28-1.35l2.5-5.28a3 3 0 0 0 0-2.58z" />
      </g>
    </svg>
  )
}

export default SendHorizontalIcon
