import { type SVGProps, useId } from 'react'

export interface MessagesCirclePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Telling a joke: the first bubble pops up and types it, dot, dot, dot, and the second one leaps in front of it, laughing out loud,
// eyes shut and mouth wide open, ha, ha, ha.
// The whole second bubble, drawn fatter in a mask, cuts the first one while it is in front.
const css = `
.la-messages-circle-playful .la-messages-circle-playful__first { transform-box: view-box; transform-origin: 2.3px 15.7px; }
.la-messages-circle-playful .la-messages-circle-playful__fx-a, .la-messages-circle-playful .la-messages-circle-playful__fx-b, .la-messages-circle-playful .la-messages-circle-playful__fx-c { opacity: 0; }
.la-messages-circle-playful .la-messages-circle-playful__fx-front { opacity: 0; transform-box: view-box; transform-origin: 21.7px 21.7px; }
.la-messages-circle-playful .la-messages-circle-playful__fx-face { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-messages-circle-playful:hover .la-messages-circle-playful__first, .la-messages-circle-playful.la-on .la-messages-circle-playful__first { animation: la-messages-circle-playful-first 1.25s both; }
.la-messages-circle-playful:hover .la-messages-circle-playful__fx-a, .la-messages-circle-playful.la-on .la-messages-circle-playful__fx-a { animation: la-messages-circle-playful-a 1.25s both; }
.la-messages-circle-playful:hover .la-messages-circle-playful__fx-b, .la-messages-circle-playful.la-on .la-messages-circle-playful__fx-b { animation: la-messages-circle-playful-b 1.25s both; }
.la-messages-circle-playful:hover .la-messages-circle-playful__fx-c, .la-messages-circle-playful.la-on .la-messages-circle-playful__fx-c { animation: la-messages-circle-playful-c 1.25s both; }
.la-messages-circle-playful:hover .la-messages-circle-playful__second, .la-messages-circle-playful.la-on .la-messages-circle-playful__second { animation: la-messages-circle-playful-second 1.25s both; }
.la-messages-circle-playful:hover .la-messages-circle-playful__fx-front, .la-messages-circle-playful.la-on .la-messages-circle-playful__fx-front { animation: la-messages-circle-playful-front 1.25s both; }
.la-messages-circle-playful:hover .la-messages-circle-playful__fx-face, .la-messages-circle-playful.la-on .la-messages-circle-playful__fx-face { animation: la-messages-circle-playful-face 1.25s both; }
@keyframes la-messages-circle-playful-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-messages-circle-playful-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.2%, 14.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  20.8% { opacity: 1; transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  27.2%, 41.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.68%, 100% { opacity: 0; transform: none; }
}
@keyframes la-messages-circle-playful-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.2%, 20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  26.4% { opacity: 1; transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  32.8%, 41.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.68%, 100% { opacity: 0; transform: none; }
}
@keyframes la-messages-circle-playful-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.2%, 25.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  32% { opacity: 1; transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  38.4%, 41.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.68%, 100% { opacity: 0; transform: none; }
}
@keyframes la-messages-circle-playful-second {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  41.6% { opacity: 0; animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 1; }
}
@keyframes la-messages-circle-playful-front {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41.6% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4%, 84.8% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: none; }
}
@keyframes la-messages-circle-playful-face {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { opacity: 1; transform: translateY(-.8px) scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: translateY(-.8px) scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.8% { opacity: 1; transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.6% { opacity: 1; transform: translateY(-.8px) scale(.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-messages-circle-playful .la-messages-circle-playful__first, .la-messages-circle-playful .la-messages-circle-playful__fx-a, .la-messages-circle-playful .la-messages-circle-playful__fx-b, .la-messages-circle-playful .la-messages-circle-playful__fx-c, .la-messages-circle-playful .la-messages-circle-playful__second, .la-messages-circle-playful .la-messages-circle-playful__fx-front, .la-messages-circle-playful .la-messages-circle-playful__fx-face { animation: none !important; } }
`

export function MessagesCirclePlayfulIcon({ size = 24, animate, className, ...props }: MessagesCirclePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontId = `la-messages-circle-playful-front-${uid}`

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
      className={`la-messages-circle-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={frontId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-messages-circle-playful__fx-front">
            <path transform="matrix(-1 0 0 1 24 6)" fill="black" stroke="black" strokeWidth={5} d="M2.696 12.708a1 1 0 0 0-.058-.785 7 7 0 1 1 3.518 3.473 1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z" />
          </g>
        </mask>
      </defs>
      <path className="la-messages-circle-playful__second" d="M19.95 10.05a7 7 0 0 1 1.412 7.872 1 1 0 0 0-.058.787l.675 2.089a1 1 0 0 1-1.236 1.168l-2.155-.631a1 1 0 0 0-.745.06 7 7 0 0 1-7.793-1.445" />
      <g mask={`url(#${frontId})`}>
        <g className="la-messages-circle-playful__first">
          <path d="M2.696 12.708a1 1 0 0 0-.058-.785 7 7 0 1 1 3.518 3.473 1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z" />
          <path className="la-messages-circle-playful__fx-a" d="M5.8 9h.01" />
          <path className="la-messages-circle-playful__fx-b" d="M9 9h.01" />
          <path className="la-messages-circle-playful__fx-c" d="M12.2 9h.01" />
        </g>
      </g>
      <g className="la-messages-circle-playful__fx-front">
        <path className="la-messages-circle-playful__fx-front-bubble" transform="matrix(-1 0 0 1 24 6)" d="M2.696 12.708a1 1 0 0 0-.058-.785 7 7 0 1 1 3.518 3.473 1 1 0 0 0-.744-.061l-2.155.63a1 1 0 0 1-1.236-1.167z" />
        <g className="la-messages-circle-playful__fx-face" strokeWidth={1.5}>
          <path className="la-messages-circle-playful__fx-face-eyes" d="m11.2 13.6 1.2-1.3 1.2 1.3M16.4 13.6l1.2-1.3 1.2 1.3" />
          <path className="la-messages-circle-playful__fx-face-mouth" fill="currentColor" d="M11.9 15.9h6.2a3.1 3.1 0 0 1-6.2 0z" />
        </g>
      </g>
    </svg>
  )
}

export default MessagesCirclePlayfulIcon
