import { type SVGProps, useId } from 'react'

export interface ToggleLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Night mode: the knob is flicked over to the right and draws the night across behind it; it clicks into a white
// crescent moon and two stars come out. Then it slides home and it is day again (pair of toggle-right).
const css = `
.la-toggle-left .la-toggle-left__fx-sky { opacity: 0; }
.la-toggle-left .la-toggle-left__fx-sky-bite { transform: translate(7px, -6px); }
.la-toggle-left .la-toggle-left__fx-sky-star-a { transform: scale(0); transform-origin: 0 0; }
.la-toggle-left .la-toggle-left__fx-sky-star-b { transform: scale(0); transform-origin: 0 0; }
.la-toggle-left .la-toggle-left__fx-ink { opacity: 0; }
.la-toggle-left:hover .la-toggle-left__knob, .la-toggle-left.la-on .la-toggle-left__knob { animation: la-toggle-left-flick 1.15s both; }
.la-toggle-left:hover .la-toggle-left__night, .la-toggle-left.la-on .la-toggle-left__night { animation: la-toggle-left-night 1.15s both; }
.la-toggle-left:hover .la-toggle-left__rim, .la-toggle-left.la-on .la-toggle-left__rim { animation: la-toggle-left-rim-hide 1.15s both; }
.la-toggle-left:hover .la-toggle-left__fx-sky-bite, .la-toggle-left.la-on .la-toggle-left__fx-sky-bite { animation: la-toggle-left-bite 1.15s both; }
.la-toggle-left:hover .la-toggle-left__fx-sky, .la-toggle-left.la-on .la-toggle-left__fx-sky { animation: la-toggle-left-sky-show 1.15s both; }
.la-toggle-left:hover .la-toggle-left__fx-sky-star-a, .la-toggle-left.la-on .la-toggle-left__fx-sky-star-a { animation: la-toggle-left-star-a 1.15s both; }
.la-toggle-left:hover .la-toggle-left__fx-sky-star-b, .la-toggle-left.la-on .la-toggle-left__fx-sky-star-b { animation: la-toggle-left-star-b 1.15s both; }
.la-toggle-left:hover .la-toggle-left__fx-ink, .la-toggle-left.la-on .la-toggle-left__fx-ink { animation: la-toggle-left-ink-show 1.15s both; }
@keyframes la-toggle-left-flick {
  0% { transform: none; animation-timing-function: linear; }
  2.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.35% { transform: translate(6px, 0px); animation-timing-function: linear; }
  72.17% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: none; }
}
@keyframes la-toggle-left-night {
  0% { transform: none; animation-timing-function: linear; }
  2.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.35% { transform: translate(22px, 0px); animation-timing-function: linear; }
  72.17% { transform: translate(22px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: none; }
}
@keyframes la-toggle-left-rim-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  24.35% { opacity: 0; animation-timing-function: steps(1, end); }
  72.17%, 100% { opacity: 1; }
}
@keyframes la-toggle-left-bite {
  0% { transform: translate(7px, -6px); animation-timing-function: linear; }
  24.35% { transform: translate(7px, -6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.26% { transform: none; animation-timing-function: linear; }
  62.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.74%, 100% { transform: translate(7px, -6px); }
}
@keyframes la-toggle-left-sky-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  94.61%, 100% { opacity: 0; }
}
@keyframes la-toggle-left-star-a {
  0% { transform: scale(0); animation-timing-function: linear; }
  34.78% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09% { transform: none; animation-timing-function: linear; }
  64.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.17%, 100% { transform: scale(0); }
}
@keyframes la-toggle-left-star-b {
  0% { transform: scale(0); animation-timing-function: linear; }
  43.48% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.78% { transform: none; animation-timing-function: linear; }
  67.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.17%, 100% { transform: scale(0); }
}
@keyframes la-toggle-left-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.7% { opacity: 1; animation-timing-function: steps(1, end); }
  94.61%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-toggle-left .la-toggle-left__knob, .la-toggle-left .la-toggle-left__night, .la-toggle-left .la-toggle-left__rim, .la-toggle-left .la-toggle-left__fx-sky-bite, .la-toggle-left .la-toggle-left__fx-sky, .la-toggle-left .la-toggle-left__fx-sky-star-a, .la-toggle-left .la-toggle-left__fx-sky-star-b, .la-toggle-left .la-toggle-left__fx-ink { animation: none !important; } }
`

export function ToggleLeftIcon({ size = 24, animate, className, ...props }: ToggleLeftIconProps) {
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
      className={`la-toggle-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-toggle-left-sky-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-toggle-left__fx-sky">
          <g className="la-toggle-left__knob" stroke="none">
            <circle cx="9" cy="12" r="4" fill="#000" />
            <circle className="la-toggle-left__fx-sky-bite" cx="11.2" cy="10.4" r="3.4" fill="#fff" />
          </g>
          <g transform="translate(6.6 10)">
            <path className="la-toggle-left__fx-sky-star-a" fill="#000" stroke="none" d="M0-2.3Q.45-.45 2.3 0 .45.45 0 2.3-.45.45-2.3 0-.45-.45 0-2.3z" />
          </g>
          <g transform="translate(9.2 15.2) scale(.7)">
            <path className="la-toggle-left__fx-sky-star-b" fill="#000" stroke="none" d="M0-2.3Q.45-.45 2.3 0 .45.45 0 2.3-.45.45-2.3 0-.45-.45 0-2.3z" />
          </g>
          </g>
        </mask>
        <clipPath id={`la-toggle-left-night-${uid}`}>
          <path className="la-toggle-left__night" d="M-21 4H1v16h-22z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-toggle-left-night-${uid})`}>
        <rect className="la-toggle-left__fx-ink" mask={`url(#la-toggle-left-sky-${uid})`} fill="currentColor" stroke="none" width="20" height="14" x="2" y="5" rx="7" />
      </g>
      <g className="la-toggle-left__rim">
        <circle className="la-toggle-left__knob" cx="9" cy="12" r="3" />
      </g>
      <rect width="20" height="14" x="2" y="5" rx="7" />
    </svg>
  )
}

export default ToggleLeftIcon
