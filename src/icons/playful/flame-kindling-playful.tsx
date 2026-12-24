import { type SVGProps, useId } from 'react'

export interface FlameKindlingPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Toasting marshmallows: the campfire roars up solid and flickers (the roar of brick-wall-fire) while a marshmallow
// on a stick is held out to it, the fire licks at it until it is toasted right through, and it is taken away to be
// eaten as the fire dies down.
const css = `
.la-flame-kindling-playful { overflow: visible; }
.la-flame-kindling-playful .la-flame-kindling-playful__flame { transform-box: view-box; transform-origin: 12px 15px; }
.la-flame-kindling-playful .la-flame-kindling-playful__fx-hot { opacity: 0; }
.la-flame-kindling-playful .la-flame-kindling-playful__fx-stick { opacity: 0; }
.la-flame-kindling-playful .la-flame-kindling-playful__fx-toast { opacity: 0; }
.la-flame-kindling-playful:hover .la-flame-kindling-playful__flame, .la-flame-kindling-playful.la-on .la-flame-kindling-playful__flame { animation: la-flame-kindling-playful-roar 1.4s both; }
.la-flame-kindling-playful:hover .la-flame-kindling-playful__fx-hot, .la-flame-kindling-playful.la-on .la-flame-kindling-playful__fx-hot { animation: la-flame-kindling-playful-hot 1.4s steps(1, end) both; }
.la-flame-kindling-playful:hover .la-flame-kindling-playful__level, .la-flame-kindling-playful.la-on .la-flame-kindling-playful__level { animation: la-flame-kindling-playful-level 1.4s both; }
.la-flame-kindling-playful:hover .la-flame-kindling-playful__fx-stick, .la-flame-kindling-playful.la-on .la-flame-kindling-playful__fx-stick { animation: la-flame-kindling-playful-stick 1.4s both; }
.la-flame-kindling-playful:hover .la-flame-kindling-playful__fx-toast, .la-flame-kindling-playful.la-on .la-flame-kindling-playful__fx-toast { animation: la-flame-kindling-playful-toast 1.4s steps(1, end) both; }
@keyframes la-flame-kindling-playful-roar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.43% { transform: scale(1.05, .9); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.14% { transform: scale(1.02, 1.14) skewX(5deg); animation-timing-function: ease-in-out; }
  26.43% { transform: scale(1.02, 1.02) skewX(-7deg); animation-timing-function: ease-in-out; }
  35.71% { transform: scale(1.02, 1.14) skewX(4deg); animation-timing-function: ease-in-out; }
  45% { transform: scale(1.02, 1.04) skewX(-8deg); animation-timing-function: ease-in-out; }
  54.29% { transform: scale(1.02, 1.14) skewX(4deg); animation-timing-function: ease-in-out; }
  65.71% { transform: scale(1.01, 1.03) skewX(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.29%, 100% { transform: none; }
}
@keyframes la-flame-kindling-playful-hot {
  0% { opacity: 0; }
  4.29% { opacity: 1; }
  85.71% { opacity: 0; }
}
@keyframes la-flame-kindling-playful-level {
  0%, 4.29% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.14%, 68.57% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  85%, 100% { transform: none; }
}
@keyframes la-flame-kindling-playful-stick {
  0% { opacity: 0; transform: translate(9px, -5px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translate(9px, -5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28.57%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  85% { opacity: 1; transform: translate(9px, -5px); animation-timing-function: steps(1, end); }
  85.07%, 100% { opacity: 0; transform: translate(9px, -5px); }
}
@keyframes la-flame-kindling-playful-toast {
  0% { opacity: 0; }
  47.14% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-flame-kindling-playful .la-flame-kindling-playful__flame, .la-flame-kindling-playful .la-flame-kindling-playful__fx-hot, .la-flame-kindling-playful .la-flame-kindling-playful__level, .la-flame-kindling-playful .la-flame-kindling-playful__fx-stick, .la-flame-kindling-playful .la-flame-kindling-playful__fx-toast { animation: none !important; } }
`

export function FlameKindlingPlayfulIcon({ size = 24, animate, className, ...props }: FlameKindlingPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const fuelId = `la-flame-kindling-playful-fuel-${uid}`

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
      className={`la-flame-kindling-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={fuelId}>
          <rect className="la-flame-kindling-playful__level" x="0" y="16.5" width="24" height="24" />
        </clipPath>
      </defs>
      <g className="la-flame-kindling-playful__flame">
        <path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2" />
        <g clipPath={`url(#${fuelId})`}>
          <path className="la-flame-kindling-playful__fx-hot" d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2" fill="currentColor" />
        </g>
      </g>
      <path d="m5 22 14-4" />
      <path d="m5 18 14 4" />
      <g className="la-flame-kindling-playful__fx-stick">
        <path className="la-flame-kindling-playful__fx-stick-rod" strokeWidth={1.2} d="m24 4.7 5.7 3M18.7 1.9l-.9-.5" />
        <rect className="la-flame-kindling-playful__fx-stick-mallow" x="18.8" y="1" width="5.6" height="4.8" rx="1.8" transform="rotate(28 21.6 3.4)" />
        <rect className="la-flame-kindling-playful__fx-toast" x="18.8" y="1" width="5.6" height="4.8" rx="1.8" transform="rotate(28 21.6 3.4)" fill="currentColor" />
      </g>
    </svg>
  )
}

export default FlameKindlingPlayfulIcon
