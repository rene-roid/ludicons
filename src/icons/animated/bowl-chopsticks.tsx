import { useId, type SVGProps } from 'react'

export interface BowlChopsticksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking up a bite: the chopsticks clack shut twice, wide open to snapped shut (each stick turns about its top
// end, held by the hand, so the tips meet), then open and reach over to the heap of rice, pinch it by its side
// and lift it clear of the bowl, hold it up a beat, set it back down and let go, easing back to rest. While the
// rice is up, an __fx arc closes the bottom of the ball (normally hidden behind the rim).
// The sticks are masked below the rim line, so their tips stay behind the bowl's front edge.
const css = `
.la-bowl-chopsticks__stick-a { transform-box: view-box; transform-origin: 18px 3px; }
.la-bowl-chopsticks__stick-b { transform-box: view-box; transform-origin: 22px 5px; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__grip, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__grip { animation: la-bowl-chopsticks-grip 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__stick-a, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__stick-a { animation: la-bowl-chopsticks-pinch-a 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__stick-b, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__stick-b { animation: la-bowl-chopsticks-pinch-b 1.1s both; }
.la-bowl-chopsticks__fx-under { opacity: 0; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__fx-under, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__fx-under { animation: la-bowl-chopsticks-under 1.1s steps(1, end) both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__food, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__food { animation: la-bowl-chopsticks-lift 1.1s both; }
@keyframes la-bowl-chopsticks-grip {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  38%, 44% { transform: translate(-3.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 64% { transform: translate(-3.6px, -1.8px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  72% { transform: translate(-3.6px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-pinch-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  6% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  17% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34%, 38% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44%, 72% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  78% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-pinch-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  6% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  17% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34%, 38% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  44%, 72% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  78% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-under {
  0%, 47% { opacity: 0; }
  47.5%, 70% { opacity: 1; }
  70.5%, 100% { opacity: 0; }
}
@keyframes la-bowl-chopsticks-lift {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 64% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bowl-chopsticks .la-bowl-chopsticks__grip, .la-bowl-chopsticks .la-bowl-chopsticks__stick-a, .la-bowl-chopsticks .la-bowl-chopsticks__stick-b, .la-bowl-chopsticks .la-bowl-chopsticks__food, .la-bowl-chopsticks .la-bowl-chopsticks__fx-under { animation: none !important; } }
`

export function BowlChopsticksIcon({ size = 24, animate, className, ...props }: BowlChopsticksIconProps) {
  const maskId = `la-bowl-chopsticks-rim-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        {/* everything above the bottom of the rim stroke: the sticks vanish behind the bowl's front wall */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="17">
          <rect x="-4" y="-4" width="32" height="17" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-bowl-chopsticks__grip">
          <path className="la-bowl-chopsticks__stick-a" d="m14 12 4-9" />
          <path className="la-bowl-chopsticks__stick-b" d="m22 5-4 7" />
        </g>
      </g>
      <g>
        <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
        <g className="la-bowl-chopsticks__food">
          <path d="M5 11.95a3.5 3.5 0 1 1 5 0" />
          <path className="la-bowl-chopsticks__fx-under" d="M5 11.95a3.5 3.5 0 0 0 5 0" />
        </g>
        <path d="M7 21h10" />
      </g>
    </svg>
  )
}

export default BowlChopsticksIcon
