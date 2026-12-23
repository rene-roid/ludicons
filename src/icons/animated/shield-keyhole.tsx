import type { SVGProps } from 'react'

export interface ShieldKeyholeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An unseen key turns: the keyhole swings a quarter turn as the shield leans back, and snaps shut again as it
// bashes forward.
const css = `
.la-shield-keyhole .la-shield-keyhole__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-keyhole .la-shield-keyhole__hole { transform-box: view-box; transform-origin: 12px 11px; }
.la-shield-keyhole:hover .la-shield-keyhole__guard, .la-shield-keyhole.la-on .la-shield-keyhole__guard { animation: la-shield-keyhole-guard 1s both; }
.la-shield-keyhole:hover .la-shield-keyhole__hole, .la-shield-keyhole.la-on .la-shield-keyhole__hole { animation: la-shield-keyhole-turn 1s both; }
@keyframes la-shield-keyhole-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-keyhole-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-keyhole .la-shield-keyhole__guard, .la-shield-keyhole .la-shield-keyhole__hole { animation: none !important; } }
`

export function ShieldKeyholeIcon({ size = 24, animate, className, ...props }: ShieldKeyholeIconProps) {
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
      className={`la-shield-keyhole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-keyhole__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g className="la-shield-keyhole__hole">
          <path d="M12 13v3" />
          <circle cx="12" cy="11" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldKeyholeIcon
