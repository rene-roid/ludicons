import { type SVGProps, useId } from 'react'

export interface CircleDollarSignPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is it worth today? The coin is an exchange counter: the dollar sign rolls away and a strip of solid gold
// comes down with the other currencies struck into it, one after another, until it stops on this one, white on gold:
// ka-ching. It shines for a moment, then the counter rolls on and the coin is plain again. The coin (the ring) gives
// a pixel as the counter stops.
const css = `
.la-circle-dollar-sign-playful .la-circle-dollar-sign-playful__fx-more { opacity: 0; }
.la-circle-dollar-sign-playful:hover .la-circle-dollar-sign-playful__reel, .la-circle-dollar-sign-playful.la-on .la-circle-dollar-sign-playful__reel { animation: la-circle-dollar-sign-playful-roll 1.2s both; }
.la-circle-dollar-sign-playful:hover .la-circle-dollar-sign-playful__coin, .la-circle-dollar-sign-playful.la-on .la-circle-dollar-sign-playful__coin { animation: la-circle-dollar-sign-playful-stop 1.2s both; }
.la-circle-dollar-sign-playful:hover .la-circle-dollar-sign-playful__fx-more, .la-circle-dollar-sign-playful.la-on .la-circle-dollar-sign-playful__fx-more { animation: la-circle-dollar-sign-playful-more-show 1.2s both; }
@keyframes la-circle-dollar-sign-playful-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.45, .05, .3, 1); }
  51.67% { transform: translate(0px, 51px); animation-timing-function: linear; }
  69.17% { transform: translate(0px, 51px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92.5% { transform: translate(0px, 68px); animation-timing-function: steps(1, end); }
  92.92%, 100% { transform: none; }
}
@keyframes la-circle-dollar-sign-playful-stop {
  0% { transform: none; animation-timing-function: linear; }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.17% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.33%, 100% { transform: none; }
}
@keyframes la-circle-dollar-sign-playful-more-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.42% { opacity: 1; animation-timing-function: steps(1, end); }
  92.92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dollar-sign-playful .la-circle-dollar-sign-playful__reel, .la-circle-dollar-sign-playful .la-circle-dollar-sign-playful__coin, .la-circle-dollar-sign-playful .la-circle-dollar-sign-playful__fx-more { animation: none !important; } }
`

export function CircleDollarSignPlayfulIcon({ size = 24, animate, className, ...props }: CircleDollarSignPlayfulIconProps) {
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
      className={`la-circle-dollar-sign-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-circle-dollar-sign-playful-coin-${uid}`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <mask id={`la-circle-dollar-sign-playful-struck-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-60" width="48" height="100">
          <path fill="#fff" stroke="none" d="M-12 -60h48v100h-48z" />
          <g stroke="#000">
            <path d="M15 9.4a4 4 0 1 0 0 5.2M7 12h5" transform="translate(0 -17)" />
            <path d="M10 16V9.5a1 1 0 0 1 5 0M8 12h4M8 16h7" transform="translate(0 -34)" />
            <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6" transform="translate(0 -51)" />
          </g>
        </mask>
      </defs>
      <g className="la-circle-dollar-sign-playful__coin">
        <g clipPath={`url(#la-circle-dollar-sign-playful-coin-${uid})`}>
          <g className="la-circle-dollar-sign-playful__reel">
            <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
            <path d="M12 18V6" />
            <g className="la-circle-dollar-sign-playful__fx-more">
              <path className="la-circle-dollar-sign-playful__fx-more-gold" mask={`url(#la-circle-dollar-sign-playful-struck-${uid})`} fill="currentColor" stroke="none" d="M0 -47.5h24v51H0z" />
              <path className="la-circle-dollar-sign-playful__fx-more-last" d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6" transform="translate(0 -68)" />
            </g>
          </g>
        </g>
        <circle cx="12" cy="12" r="10" />
      </g>
    </svg>
  )
}

export default CircleDollarSignPlayfulIcon
