import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BowlChopsticksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking up a bite: the chopsticks open, reach over to the heap of rice, pinch it and lift it clear of the bowl,
// then set it back down and let go. Each stick turns about its top end, where the hand holds it. Everything is cut
// off at the rim, so the rice and the tips sink behind the front of the bowl.
const css = `
.la-bowl-chopsticks .la-bowl-chopsticks__fx-under { opacity: 0; }
.la-bowl-chopsticks .la-bowl-chopsticks__stick-a { transform-box: view-box; transform-origin: 18px 3px; }
.la-bowl-chopsticks .la-bowl-chopsticks__stick-b { transform-box: view-box; transform-origin: 22px 5px; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__grip, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__grip { animation: la-bowl-chopsticks-grip 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__stick-a, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__stick-a { animation: la-bowl-chopsticks-stick-a 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__stick-b, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__stick-b { animation: la-bowl-chopsticks-stick-b 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__food, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__food { animation: la-bowl-chopsticks-food 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__fx-under, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__fx-under { animation: la-bowl-chopsticks-under 1.1s both; }
@keyframes la-bowl-chopsticks-grip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23.64%, 30% { transform: translate(-3.6px, .6px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  45.45%, 54.55% { transform: translate(-3.6px, -1.8px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  69.09% { transform: translate(-3.6px, .6px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-stick-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  19.09% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  30%, 67.27% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  78.18% { transform: rotate(3.2deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-stick-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  19.09% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  30%, 67.27% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  78.18% { transform: rotate(-3.2deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-food {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  45.45%, 54.55% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  69.09%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-under {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  69.55%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bowl-chopsticks .la-bowl-chopsticks__grip, .la-bowl-chopsticks .la-bowl-chopsticks__stick-a, .la-bowl-chopsticks .la-bowl-chopsticks__stick-b, .la-bowl-chopsticks .la-bowl-chopsticks__food, .la-bowl-chopsticks .la-bowl-chopsticks__fx-under { animation: none !important; } }
`

export function BowlChopsticksIcon({ size = 24, animate, className, ...props }: BowlChopsticksIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const rimId = `la-bowl-chopsticks-rim-${uid}`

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
      className={`la-bowl-chopsticks${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={rimId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="17">
          <rect x="-4" y="-4" width="32" height="17" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${rimId})`}>
        <g className="la-bowl-chopsticks__grip">
          <path className="la-bowl-chopsticks__stick-a" d="m14 12 4-9" />
          <path className="la-bowl-chopsticks__stick-b" d="m22 5-4 7" />
        </g>
        <g className="la-bowl-chopsticks__food">
          <path d="M5 11.95a3.5 3.5 0 1 1 5 0" />
          <path className="la-bowl-chopsticks__fx-under" d="M5 11.95a3.5 3.5 0 0 0 5 0" />
        </g>
      </g>
      <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
      <path d="M7 21h10" />
    </svg>
  )
}

export default BowlChopsticksIcon
