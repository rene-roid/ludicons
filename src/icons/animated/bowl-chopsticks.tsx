import { useId, type SVGProps } from 'react'

export interface BowlChopsticksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Digging in: the chopsticks clack shut twice (each stick turns about its top end, held by the hand, so the tips
// meet), open wide and dive into the bowl, sliding in behind its front rim (masked below the rim line); they pinch
// a bite, and the poke jolts the bowl so the heap of rice hops; then they lift back out, still pinched, and ease
// open to rest.
const css = `
.la-bowl-chopsticks__stick-a { transform-box: view-box; transform-origin: 18px 3px; }
.la-bowl-chopsticks__stick-b { transform-box: view-box; transform-origin: 22px 5px; }
.la-bowl-chopsticks__bowl { transform-box: view-box; transform-origin: 12px 21px; }
.la-bowl-chopsticks__food { transform-box: view-box; transform-origin: 7.5px 12px; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__grip, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__grip { animation: la-bowl-chopsticks-grip 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__stick-a, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__stick-a { animation: la-bowl-chopsticks-pinch-a 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__stick-b, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__stick-b { animation: la-bowl-chopsticks-pinch-b 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__bowl, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__bowl { animation: la-bowl-chopsticks-jolt 1.1s both; }
.la-bowl-chopsticks:hover .la-bowl-chopsticks__food, .la-bowl-chopsticks.la-on .la-bowl-chopsticks__food { animation: la-bowl-chopsticks-hop 1.1s both; }
@keyframes la-bowl-chopsticks-grip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.18% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.64% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  20.91% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.36% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  35.45% { transform: translate(0.4px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  43.64% { transform: translate(-1.4px, 4px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  49.09% { transform: translate(-1.4px, 4px); animation-timing-function: ease-in-out; }
  54.55% { transform: translate(-1.4px, 4px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  69.09% { transform: translate(0.3px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-pinch-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.18% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.64% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  20.91% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.36% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  35.45% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  43.64% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  49.09% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  54.55% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  69.09% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-pinch-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.18% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.64% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  20.91% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.36% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  35.45% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  43.64% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  49.09% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  54.55% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  69.09% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-jolt {
  0%, 42.73% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.36% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  63.64%, 100% { transform: none; }
}
@keyframes la-bowl-chopsticks-hop {
  0%, 43.64% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  52.73% { transform: translateY(-2.2px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  61.82% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  69.09%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bowl-chopsticks .la-bowl-chopsticks__grip, .la-bowl-chopsticks .la-bowl-chopsticks__stick-a, .la-bowl-chopsticks .la-bowl-chopsticks__stick-b, .la-bowl-chopsticks .la-bowl-chopsticks__bowl, .la-bowl-chopsticks .la-bowl-chopsticks__food { animation: none !important; } }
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
      <g className="la-bowl-chopsticks__bowl">
        <path d="M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z" />
        <path className="la-bowl-chopsticks__food" d="M5 11.95a3.5 3.5 0 1 1 5 0" />
        <path d="M7 21h10" />
      </g>
    </svg>
  )
}

export default BowlChopsticksIcon
