import type { SVGProps } from 'react'

export interface CircleEuroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck (shared by the circle coins): the die presses on the euro sign, then the press lifts it up off the coin,
// tilting, hangs a beat, and strikes it back into the metal hard and fast; the blow knocks it down below its
// place, squashed flat, it stays pressed in a moment and eases back up to its size. The ring is the coin's rim and holds still.
// The lift is up as well as bigger (with the stroke kept near 2), so it reads as raised, not zoomed; at its top the
// sign stays at least 1u clear of the rim. The blow squashes it from the top, so it is pressed down into the coin.
const css = `
.la-circle-euro .la-circle-euro__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-euro:hover .la-circle-euro__sign, .la-circle-euro.la-on .la-circle-euro__sign { animation: la-circle-euro-strike 1s both; }
@keyframes la-circle-euro-strike {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  10% { transform: translateY(.6px) scale(.95); stroke-width: 2px; animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  30% { transform: translateY(-1.7px) scale(1.12) rotate(-9deg); stroke-width: 1.8px; animation-timing-function: ease-in-out; }
  38% { transform: translateY(-1.9px) scale(1.13) rotate(-10deg); stroke-width: 1.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  44%, 50% { transform: translateY(.8px) scale(1.08, .84); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  72%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-euro .la-circle-euro__sign { animation: none !important; } }
`

export function CircleEuroIcon({ size = 24, animate, className, ...props }: CircleEuroIconProps) {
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
      className={`la-circle-euro${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-euro__sign">
        <path d="M15 9.4a4 4 0 1 0 0 5.2" />
        <path d="M7 12h5" />
      </g>
    </svg>
  )
}

export default CircleEuroIcon
