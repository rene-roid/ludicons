import type { SVGProps } from 'react'

export interface CirclePoundSterlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck: circle-dollar-sign's strike with the pound sign: the die presses on it, lifts it up off the coin, tilting,
// hangs a beat, and strikes it back into the metal hard and fast, knocking it down below its place squashed flat; it
// stays pressed in a moment before easing back up. The ring is the coin's rim and holds still. The sign keeps its size
// while it is lifted; the tall hook of the £ only has room for a 1.5u rise, which leaves it 1.45u clear of the rim.
const css = `
.la-circle-pound-sterling .la-circle-pound-sterling__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-pound-sterling:hover .la-circle-pound-sterling__sign, .la-circle-pound-sterling.la-on .la-circle-pound-sterling__sign { animation: la-circle-pound-sterling-strike 1s both; }
@keyframes la-circle-pound-sterling-strike {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  10% { transform: translateY(.6px) scale(.95); stroke-width: 2px; animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  30% { transform: translateY(-1.35px) rotate(-13deg); stroke-width: 2px; animation-timing-function: ease-in-out; }
  38% { transform: translateY(-1.5px) rotate(-14deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  44%, 50% { transform: translateY(.8px) scale(1.08, .84); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  72%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pound-sterling .la-circle-pound-sterling__sign { animation: none !important; } }
`

export function CirclePoundSterlingIcon({ size = 24, animate, className, ...props }: CirclePoundSterlingIconProps) {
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
      className={`la-circle-pound-sterling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-pound-sterling__sign">
        <path d="M10 16V9.5a1 1 0 0 1 5 0" />
        <path d="M8 12h4" />
        <path d="M8 16h7" />
      </g>
    </svg>
  )
}

export default CirclePoundSterlingIcon
