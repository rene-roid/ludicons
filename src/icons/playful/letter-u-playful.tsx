import { type SVGProps, useId } from 'react'

export interface LetterUPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// U is for UFO: the U pops into a flying saucer, its beam comes on, and a small u on the ground under it is lifted
// off its feet, up the beam and into the ship; then the beam goes out and the saucer is a U again.
const css = `
.la-letter-u-playful .la-letter-u-playful__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-u-playful .la-letter-u-playful__fx-ufo { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-u-playful .la-letter-u-playful__fx-ufo { opacity: 0; }
.la-letter-u-playful .la-letter-u-playful__fx-beam { opacity: 0; }
.la-letter-u-playful .la-letter-u-playful__fx-small { transform-box: view-box; transform-origin: 12px 14px; }
.la-letter-u-playful .la-letter-u-playful__fx-small { opacity: 0; }
.la-letter-u-playful:hover .la-letter-u-playful__letter, .la-letter-u-playful.la-on .la-letter-u-playful__letter { animation: la-letter-u-playful-letter 1.3s both; }
.la-letter-u-playful:hover .la-letter-u-playful__fx-ufo, .la-letter-u-playful.la-on .la-letter-u-playful__fx-ufo { animation: la-letter-u-playful-thing 1.3s both; }
.la-letter-u-playful:hover .la-letter-u-playful__fx-beam, .la-letter-u-playful.la-on .la-letter-u-playful__fx-beam { animation: la-letter-u-playful-beam 1.3s both; }
.la-letter-u-playful:hover .la-letter-u-playful__fx-small, .la-letter-u-playful.la-on .la-letter-u-playful__fx-small { animation: la-letter-u-playful-lifted 1.3s both; }
.la-letter-u-playful:hover .la-letter-u-playful__ship, .la-letter-u-playful.la-on .la-letter-u-playful__ship { animation: la-letter-u-playful-hover 1.3s both; }
@keyframes la-letter-u-playful-letter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  4.62% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.69% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  86.15% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.15%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-u-playful-thing {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62% { opacity: 1; transform: none; animation-timing-function: linear; }
  82.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.15% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  86.23%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-letter-u-playful-beam {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  19.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  75.46%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@keyframes la-letter-u-playful-lifted {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  35.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  66.15% { opacity: 1; transform: translate(0px, -9.5px) scale(.5); animation-timing-function: steps(1, end); }
  66.23%, 100% { opacity: 0; transform: none; }
}
@keyframes la-letter-u-playful-hover {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.77% { transform: translate(0px, 0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.85% { transform: translate(0px, -0.5px); animation-timing-function: linear; }
  65.38% { transform: translate(0px, -0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-u-playful .la-letter-u-playful__letter, .la-letter-u-playful .la-letter-u-playful__fx-ufo, .la-letter-u-playful .la-letter-u-playful__fx-beam, .la-letter-u-playful .la-letter-u-playful__fx-small, .la-letter-u-playful .la-letter-u-playful__ship { animation: none !important; } }
`

export function LetterUPlayfulIcon({ size = 24, animate, className, ...props }: LetterUPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-letter-u-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-u-playful-ports-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <circle cx="6.5" cy="9.2" r="1.1" />
            <circle cx="12" cy="9.8" r="1.1" />
            <circle cx="17.5" cy="9.2" r="1.1" />
          </g>
        </mask>
        <clipPath id={`la-letter-u-playful-below-${uid}`}>
          <path d="M0 13h24v11H0z" />
        </clipPath>
      </defs>
      <path className="la-letter-u-playful__letter" d="M6 4v10a6 6 0 0 0 12 0V4" />
      <g className="la-letter-u-playful__fx-ufo">
        <g className="la-letter-u-playful__ship">
          <path className="la-letter-u-playful__fx-ufo-bit" mask={`url(#la-letter-u-playful-ports-${uid})`} fill="currentColor" stroke="none" d="M12 1.5c3 0 5.2 2 5.5 4.6C21 6.8 23 7.9 23 9.2 23 11 18.2 12.5 12 12.5S1 11 1 9.2C1 7.9 3 6.8 6.5 6.1 6.8 3.5 9 1.5 12 1.5z" />
        </g>
      </g>
      <g clipPath={`url(#la-letter-u-playful-below-${uid})`}>
        <path className="la-letter-u-playful__fx-small" d="M9.5 15.5v3a2.5 2.5 0 0 0 5 0v-3" />
      </g>
      <path className="la-letter-u-playful__fx-beam" pathLength={1} strokeWidth={1.6} d="M5.7 14.5 3 22.5" />
      <path className="la-letter-u-playful__fx-beam" pathLength={1} strokeWidth={1.6} d="M18.3 14.5 21 22.5" />
    </svg>
  )
}

export default LetterUPlayfulIcon
