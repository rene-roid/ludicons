import { type SVGProps, useId } from 'react'

export interface HeartXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned down: the heart fills up with love and swells with its first beat, but the X has been lifted off and slams
// down on it before the second: the heart is knocked back and all the love drops out of it.
const css = `
.la-heart-x .la-heart-x__ex { transform-box: fill-box; transform-origin: center; }
.la-heart-x .la-heart-x__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart-x .la-heart-x__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-x:hover .la-heart-x__ex, .la-heart-x.la-on .la-heart-x__ex { animation: la-heart-x-slam 1.15s both; }
.la-heart-x:hover .la-heart-x__fx-love, .la-heart-x.la-on .la-heart-x__fx-love { animation: la-heart-x-love 1.15s both; }
.la-heart-x:hover .la-heart-x__heart, .la-heart-x.la-on .la-heart-x__heart { animation: la-heart-x-beat 1.15s both; }
@keyframes la-heart-x-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.61% { transform: translate(1.6px, 4px) rotate(20deg); animation-timing-function: linear; }
  36.52% { transform: translate(1.6px, 4px) rotate(20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.48% { transform: translate(-1.2px, -0.8px) rotate(-6deg); animation-timing-function: linear; }
  53.91% { transform: translate(-1.2px, -0.8px) rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.57%, 100% { transform: none; }
}
@keyframes la-heart-x-love {
  0% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: linear; }
  1.74% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.22% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: linear; }
  43.48% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.09%, 100% { transform: translate(0px, 21px); opacity: 1; }
}
@keyframes la-heart-x-beat {
  0% { transform: none; animation-timing-function: linear; }
  20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.09% { transform: scale(0.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.91% { transform: scale(1.07); animation-timing-function: linear; }
  43.04% { transform: scale(1.07); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.83% { transform: translate(-1px, -.6px) scale(.86); animation-timing-function: linear; }
  62.61% { transform: translate(-1px, -.6px) scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-x .la-heart-x__ex, .la-heart-x .la-heart-x__fx-love, .la-heart-x .la-heart-x__heart { animation: none !important; } }
`

export function HeartXIcon({ size = 24, animate, className, ...props }: HeartXIconProps) {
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
      className={`la-heart-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-x-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <mask id={`la-heart-x-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={5.2}>
            <g className="la-heart-x__ex">
              <path d="m15.5 12.5 5 5" />
              <path d="m20.5 12.5-5 5" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-heart-x-clear-${uid})`}>
        <g className="la-heart-x__heart">
          <g clipPath={`url(#la-heart-x-inside-${uid})`}>
            <path className="la-heart-x__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
        </g>
      </g>
      <g className="la-heart-x__heart">
        <path d="M21.955 8.774a5.5 5.5 0 0 0-9.546-2.95.6.6 0 0 1-.818 0A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 2.57.352" />
      </g>
      <g className="la-heart-x__ex">
        <path d="m15.5 12.5 5 5" />
        <path d="m20.5 12.5-5 5" />
      </g>
    </svg>
  )
}

export default HeartXIcon
