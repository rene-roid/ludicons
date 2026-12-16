import type { SVGProps } from 'react'

export interface CircleDollarSignIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck (shared by the circle coins): the die presses on the dollar sign, then the press lifts it up off the coin,
// tilting, hangs a beat, and strikes it back into the metal hard and fast; it is squashed flat for an instant by
// the blow and eases back to its size. The ring is the coin's rim and holds still.
// The lift is up as well as bigger (with the stroke kept near 2), so it reads as raised, not zoomed; at its top the
// sign stays at least 1u clear of the rim. The blow squashes it from the top, so it is pressed down into the coin.
const css = `
.la-circle-dollar-sign .la-circle-dollar-sign__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-dollar-sign:hover .la-circle-dollar-sign__sign, .la-circle-dollar-sign.la-on .la-circle-dollar-sign__sign { animation: la-circle-dollar-sign-strike 1s both; }
@keyframes la-circle-dollar-sign-strike {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  8% { transform: translateY(.4px) scale(.94); stroke-width: 2px; animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  30% { transform: translateY(-0.6px) scale(1.05) rotate(-9deg); stroke-width: 1.9px; animation-timing-function: ease-in-out; }
  38% { transform: translateY(-0.7px) scale(1.06) rotate(-10deg); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  44% { transform: translateY(.9px) scale(1.06, .8); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dollar-sign .la-circle-dollar-sign__sign { animation: none !important; } }
`

export function CircleDollarSignIcon({ size = 24, animate, className, ...props }: CircleDollarSignIconProps) {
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
      className={`la-circle-dollar-sign${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-dollar-sign__sign">
        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
        <path d="M12 18V6" />
      </g>
    </svg>
  )
}

export default CircleDollarSignIcon
