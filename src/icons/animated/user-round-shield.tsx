import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UserRoundShieldIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Protected: the shield swings up from the corner and grows until it covers the whole person, a ball comes flying
// in, the shield takes the hit and turns solid with the person safe inside it, and the ball bounces off; then the
// shield is lowered and they are still there, unharmed.
const css = `
.la-user-round-shield { overflow: visible; }
.la-user-round-shield .la-user-round-shield__fx-clear { transform-box: view-box; transform-origin: 18px 17px; transform: scale(0); }
.la-user-round-shield .la-user-round-shield__shield { transform-box: view-box; transform-origin: 18px 17px; }
.la-user-round-shield .la-user-round-shield__fx-cover, .la-user-round-shield .la-user-round-shield__fx-solid, .la-user-round-shield .la-user-round-shield__fx-ball, .la-user-round-shield .la-user-round-shield__fx-rest, .la-user-round-shield .la-user-round-shield__fx-spark { opacity: 0; }
.la-user-round-shield:hover .la-user-round-shield__shield, .la-user-round-shield.la-on .la-user-round-shield__shield { animation: la-user-round-shield-guard 1.15s both; }
.la-user-round-shield:hover .la-user-round-shield__fx-cover, .la-user-round-shield.la-on .la-user-round-shield__fx-cover { animation: la-user-round-shield-cover 1.15s steps(1, end) both; }
.la-user-round-shield:hover .la-user-round-shield__plate, .la-user-round-shield.la-on .la-user-round-shield__plate { animation: la-user-round-shield-weight 1.15s both; }
.la-user-round-shield:hover .la-user-round-shield__fx-solid, .la-user-round-shield.la-on .la-user-round-shield__fx-solid { animation: la-user-round-shield-flash 1.15s both; }
.la-user-round-shield:hover .la-user-round-shield__fx-ball, .la-user-round-shield.la-on .la-user-round-shield__fx-ball { animation: la-user-round-shield-ball 1.15s both; }
.la-user-round-shield:hover .la-user-round-shield__fx-spark, .la-user-round-shield.la-on .la-user-round-shield__fx-spark { animation: la-user-round-shield-spark 1.15s both; }
.la-user-round-shield:hover .la-user-round-shield__fx-rest, .la-user-round-shield.la-on .la-user-round-shield__fx-rest { animation: la-user-round-shield-whole 1.15s both; }
.la-user-round-shield:hover .la-user-round-shield__fx-clear, .la-user-round-shield.la-on .la-user-round-shield__fx-clear { animation: la-user-round-shield-clear 1.15s both; }
@keyframes la-user-round-shield-clear {
  0%, 60% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-user-round-shield-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24%, 37% { transform: translate(-8px, -4.8px) scale(2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: translate(-8.8px, -4.8px) scale(2); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  52%, 70% { transform: translate(-8px, -4.8px) scale(2); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-user-round-shield-cover {
  0% { opacity: 0; }
  17% { opacity: 1; }
  77%, 100% { opacity: 0; }
}
@keyframes la-user-round-shield-weight {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24%, 70% { stroke-width: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98%, 100% { stroke-width: 2; }
}
@keyframes la-user-round-shield-flash {
  0%, 37% { opacity: 0; animation-timing-function: steps(1, end); }
  37.1%, 80% { opacity: 1; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; }
}
@keyframes la-user-round-shield-ball {
  0%, 21% { opacity: 0; transform: translate(9px, -9px); animation-timing-function: steps(1, end); }
  21.1% { opacity: 1; transform: translate(9px, -9px); animation-timing-function: linear; }
  37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.1, .6, .5, 1); }
  54% { opacity: 1; transform: translate(6.5px, 6px); animation-timing-function: linear; }
  60%, 100% { opacity: 0; transform: translate(8px, 9px); }
}
@keyframes la-user-round-shield-spark {
  0%, 37% { opacity: 0; stroke-dasharray: .5 1.6; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  37.1% { opacity: 1; stroke-dasharray: .5 1.6; stroke-dashoffset: .3; animation-timing-function: ease-out; }
  50% { opacity: 1; stroke-dasharray: .5 1.6; stroke-dashoffset: -.5; animation-timing-function: ease-in; }
  55%, 100% { opacity: 0; stroke-dasharray: .5 1.6; stroke-dashoffset: -.7; }
}
@keyframes la-user-round-shield-whole {
  0%, 10% { opacity: 0; animation-timing-function: steps(1, end); }
  18%, 78% { opacity: 1; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-shield .la-user-round-shield__shield, .la-user-round-shield .la-user-round-shield__plate, .la-user-round-shield .la-user-round-shield__fx-cover, .la-user-round-shield .la-user-round-shield__fx-solid, .la-user-round-shield .la-user-round-shield__fx-ball, .la-user-round-shield .la-user-round-shield__fx-spark, .la-user-round-shield .la-user-round-shield__fx-rest, .la-user-round-shield .la-user-round-shield__fx-clear { animation: none !important; } }
`

export function UserRoundShieldIcon({ size = 24, animate, className, ...props }: UserRoundShieldIconProps) {
  const id = `la-user-round-shield-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-user-round-shield${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <path className="la-user-round-shield__shield" d="M22 17.5c0 2.5-1.75 3.75-3.83 4.474a.5.5 0 0 1-.335-.005C15.75 21.25 14 20 14 17.5V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" fill="#000" stroke="#000" strokeWidth={1.4} />
          <rect className="la-user-round-shield__fx-cover" x="-6" y="-6" width="36" height="36" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bust`} maskUnits="userSpaceOnUse" x="12" y="10" width="12" height="14">
          <rect x="12" y="10" width="12" height="14" fill="#fff" stroke="none" />
          <circle cx="18" cy="15.4" r="1.35" fill="#000" stroke="none" />
          <path d="M15.7 19.4a2.3 2.1 0 0 1 4.6 0z" fill="#000" stroke="#000" strokeWidth={.4} />
          <path className="la-user-round-shield__fx-clear" d="M22 17.5c0 2.5-1.75 3.75-3.83 4.474a.5.5 0 0 1-.335-.005C15.75 21.25 14 20 14 17.5V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-behind)`}>
        <path d="M2 21a8 8 0 0 1 8-8 5 5 0 1 1 4.845-3.759" />
        <path className="la-user-round-shield__fx-rest" d="M10 13A8 8 0 0 1 18 21M10 13A5 5 0 0 0 14.845 9.241" />
      </g>
      <g className="la-user-round-shield__shield">
        <g className="la-user-round-shield__plate">
          <path className="la-user-round-shield__fx-solid" mask={`url(#${id}-bust)`} fill="currentColor" d="M22 17.5c0 2.5-1.75 3.75-3.83 4.474a.5.5 0 0 1-.335-.005C15.75 21.25 14 20 14 17.5V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />
          <path d="M22 17.5c0 2.5-1.75 3.75-3.83 4.474a.5.5 0 0 1-.335-.005C15.75 21.25 14 20 14 17.5V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" />
        </g>
      </g>
      <circle className="la-user-round-shield__fx-ball" cx="20.9" cy="9.5" r="1.9" fill="currentColor" stroke="none" />
      <path className="la-user-round-shield__fx-spark" pathLength={1} d="M20.3 5.5l1-3.4" />
      <path className="la-user-round-shield__fx-spark" pathLength={1} d="M20.3 13.5l1 3.4" />
    </svg>
  )
}

export default UserRoundShieldIcon
