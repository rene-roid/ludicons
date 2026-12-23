import type { SVGProps } from 'react'

export interface UserCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the person lifts their chin as the tick's long stroke is drawn back, the tick is flicked out, and they
// give it one deep nod, the shoulders dipping with it.
const css = `
.la-user-check:hover .la-user-check__head, .la-user-check.la-on .la-user-check__head { animation: la-user-check-nod 1s both; }
.la-user-check:hover .la-user-check__body, .la-user-check.la-on .la-user-check__body { animation: la-user-check-dip 1s both; }
.la-user-check:hover .la-user-check__tick, .la-user-check.la-on .la-user-check__tick { animation: la-user-check-flick 1s both; }
@keyframes la-user-check-nod {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 32% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 56% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-user-check-dip {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44%, 56% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-user-check-flick {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 32% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-check .la-user-check__head, .la-user-check .la-user-check__body, .la-user-check .la-user-check__tick { animation: none !important; } }
`

export function UserCheckIcon({ size = 24, animate, className, ...props }: UserCheckIconProps) {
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
      className={`la-user-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-check__body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-check__head" cx="9" cy="7" r="4" />
      <path className="la-user-check__tick" pathLength={1} d="m16 11 2 2 4-4" />
    </svg>
  )
}

export default UserCheckIcon
