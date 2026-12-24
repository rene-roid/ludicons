import { useId, type SVGProps } from 'react'

export interface PlayingCardsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The boomerang throw: the front card is flicked away and flies spinning right round behind the other one, an ace that has
// sat up to watch, comes whirling back past its front and slaps down in its place.
const css = `
.la-playing-cards { overflow: visible; }
.la-playing-cards .la-playing-cards__fly, .la-playing-cards .la-playing-cards__fx-black-dark, .la-playing-cards .la-playing-cards__fx-far-in, .la-playing-cards .la-playing-cards__fx-near-halo, .la-playing-cards .la-playing-cards__fx-ace-in { transform-box: view-box; transform-origin: 14px 12px; }
.la-playing-cards .la-playing-cards__fx-ace, .la-playing-cards .la-playing-cards__fx-black, .la-playing-cards .la-playing-cards__fx-far, .la-playing-cards .la-playing-cards__fx-near { opacity: 0; }
.la-playing-cards:hover .la-playing-cards__fly, .la-playing-cards.la-on .la-playing-cards__fly, .la-playing-cards:hover .la-playing-cards__fx-far-in, .la-playing-cards.la-on .la-playing-cards__fx-far-in, .la-playing-cards:hover .la-playing-cards__fx-near-halo, .la-playing-cards.la-on .la-playing-cards__fx-near-halo, .la-playing-cards:hover .la-playing-cards__fx-black-dark, .la-playing-cards.la-on .la-playing-cards__fx-black-dark { animation: la-playing-cards-fly 1.3s both; }
.la-playing-cards:hover .la-playing-cards__front, .la-playing-cards.la-on .la-playing-cards__front { animation: la-playing-cards-front 1.3s steps(1, end) both; }
.la-playing-cards:hover .la-playing-cards__back, .la-playing-cards.la-on .la-playing-cards__back { animation: la-playing-cards-back 1.3s steps(1, end) both; }
.la-playing-cards:hover .la-playing-cards__fx-black, .la-playing-cards.la-on .la-playing-cards__fx-black { animation: la-playing-cards-fx-black 1.3s steps(1, end) both; }
.la-playing-cards:hover .la-playing-cards__fx-far, .la-playing-cards.la-on .la-playing-cards__fx-far { animation: la-playing-cards-fx-far 1.3s steps(1, end) both; }
.la-playing-cards:hover .la-playing-cards__fx-near, .la-playing-cards.la-on .la-playing-cards__fx-near { animation: la-playing-cards-fx-near 1.3s steps(1, end) both; }
.la-playing-cards:hover .la-playing-cards__fx-ace, .la-playing-cards.la-on .la-playing-cards__fx-ace { animation: la-playing-cards-fx-ace 1.3s steps(1, end) both; }
.la-playing-cards:hover .la-playing-cards__fx-ace-in, .la-playing-cards.la-on .la-playing-cards__fx-ace-in { animation: la-playing-cards-fx-ace-in 1.3s both; }
@keyframes la-playing-cards-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.38% { transform: translate(-1.50px, 5.00px) rotate(0deg) scale(0.440); animation-timing-function: linear; }
  19.31% { transform: translate(2.90px, 4.66px) rotate(45deg) scale(0.435); animation-timing-function: linear; }
  23.15% { transform: translate(6.63px, 3.68px) rotate(90deg) scale(0.419); animation-timing-function: linear; }
  27.08% { transform: translate(9.12px, 2.22px) rotate(135deg) scale(0.397); animation-timing-function: linear; }
  30.92% { transform: translate(10.00px, 0.50px) rotate(180deg) scale(0.370); animation-timing-function: linear; }
  34.85% { transform: translate(9.12px, -1.22px) rotate(225deg) scale(0.343); animation-timing-function: linear; }
  38.77% { transform: translate(6.63px, -2.68px) rotate(270deg) scale(0.321); animation-timing-function: linear; }
  42.62% { transform: translate(2.90px, -3.66px) rotate(315deg) scale(0.305); animation-timing-function: linear; }
  46.54% { transform: translate(-1.50px, -4.00px) rotate(360deg) scale(0.300); animation-timing-function: linear; }
  50.46% { transform: translate(-5.90px, -3.66px) rotate(405deg) scale(0.305); animation-timing-function: linear; }
  54.31% { transform: translate(-9.63px, -2.68px) rotate(450deg) scale(0.321); animation-timing-function: linear; }
  58.23% { transform: translate(-12.12px, -1.22px) rotate(495deg) scale(0.343); animation-timing-function: linear; }
  62.15% { transform: translate(-13.00px, 0.50px) rotate(540deg) scale(0.370); animation-timing-function: linear; }
  66% { transform: translate(-12.12px, 2.22px) rotate(585deg) scale(0.397); animation-timing-function: linear; }
  69.92% { transform: translate(-9.63px, 3.68px) rotate(630deg) scale(0.419); animation-timing-function: linear; }
  73.77% { transform: translate(-5.90px, 4.66px) rotate(675deg) scale(0.435); animation-timing-function: linear; }
  77.69% { transform: translate(-1.50px, 5.00px) rotate(720deg) scale(0.440); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.46%, 100% { transform: none; }
}
@keyframes la-playing-cards-front {
  0% { opacity: 1; }
  11.54% { opacity: 0; }
  81.54%, 100% { opacity: 1; }
}
@keyframes la-playing-cards-back {
  0% { opacity: 1; }
  8.46% { opacity: 0; }
  86.92%, 100% { opacity: 1; }
}
@keyframes la-playing-cards-fx-black {
  0% { opacity: 0; }
  11.54% { opacity: 1; }
  29.38% { opacity: 0; }
  63.69% { opacity: 1; }
  81.54%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fx-far {
  0% { opacity: 0; }
  29.38% { opacity: 1; }
  63.69%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fx-near {
  0% { opacity: 0; }
  8.46% { opacity: 1; }
  29.38% { opacity: 0; }
  63.69% { opacity: 1; }
  86.92%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fx-ace {
  0% { opacity: 0; }
  8.46% { opacity: 1; }
  86.92%, 100% { opacity: 0; }
}
@keyframes la-playing-cards-fx-ace-in {
  0% { transform: translate(-.4px, 1px) rotate(-24.4deg) scale(.86); animation-timing-function: steps(1, end); }
  7.69% { transform: translate(-.4px, 1px) rotate(-24.4deg) scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translate(-1.5px, .5px) scale(.8); animation-timing-function: steps(1, end); }
  76.92% { transform: translate(-1.5px, .5px) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: translate(-.4px, 1px) rotate(-24.4deg) scale(.86); }
}
@media (prefers-reduced-motion: reduce) { .la-playing-cards .la-playing-cards__fly, .la-playing-cards .la-playing-cards__fx-far-in, .la-playing-cards .la-playing-cards__fx-near-halo, .la-playing-cards .la-playing-cards__fx-black-dark, .la-playing-cards .la-playing-cards__front, .la-playing-cards .la-playing-cards__back, .la-playing-cards .la-playing-cards__fx-black, .la-playing-cards .la-playing-cards__fx-far, .la-playing-cards .la-playing-cards__fx-near, .la-playing-cards .la-playing-cards__fx-ace, .la-playing-cards .la-playing-cards__fx-ace-in { animation: none !important; } }
`

export function PlayingCardsIcon({ size = 24, animate, className, ...props }: PlayingCardsIconProps) {
  const id = `la-playing-cards-${useId().replace(/\W/g, '')}`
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
      className={`la-playing-cards${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-near`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-playing-cards__fx-near"><rect className="la-playing-cards__fx-near-halo" x="7" y="2" width="14" height="20" rx="2" fill="#000" stroke="#000" strokeWidth={6} /></g>
        </mask>
        <mask id={`${id}-far`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-playing-cards__fx-ace-in"><rect x="7" y="2" width="14" height="20" rx="2" fill="#000" stroke="#000" strokeWidth={5} /></g>
        </mask>
        <mask id={`${id}-pip`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path fill="#000" stroke="#000" strokeWidth={3} d="M14.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
        </mask>
      </defs>
      <path className="la-playing-cards__back" d="m7.18 20.827-5-11a2 2 0 0 1 .993-2.647L7 5.44" />
      <g className="la-playing-cards__fx-ace" mask={`url(#${id}-near)`}>
        <g className="la-playing-cards__fx-ace-in" strokeWidth={2.5}>
          <rect className="la-playing-cards__fx-ace-in-art" x="7" y="2" width="14" height="20" rx="2" />
          <path className="la-playing-cards__fx-ace-in-art" fill="currentColor" strokeWidth={1} d="M14 6.8c-1.2 2-4 3.3-4 5.6a2 2 0 0 0 3.4 1.4l-.7 2.6h2.6l-.7-2.6a2 2 0 0 0 3.4-1.4c0-2.3-2.8-3.6-4-5.6z" />
        </g>
      </g>
      <g className="la-playing-cards__front">
        <g className="la-playing-cards__fly">
          <rect x="7" y="2" width="14" height="20" rx="2" />
          <path d="M14.832 8.445a1 1 0 0 0-1.589-.098l-2.075 3.098a1 1 0 0 0 0 1.11l2 3a1 1 0 0 0 1.664 0l2-3a1 1 0 0 0 0-1.11z" />
        </g>
      </g>
      <g className="la-playing-cards__fx-far" mask={`url(#${id}-far)`}><g className="la-playing-cards__fx-far-in"><rect className="la-playing-cards__fx-far-in-art" mask={`url(#${id}-pip)`} x="7" y="2" width="14" height="20" rx="2" fill="currentColor" /></g></g>
      <g className="la-playing-cards__fx-black"><g className="la-playing-cards__fx-black-dark"><rect className="la-playing-cards__fx-black-dark-art" mask={`url(#${id}-pip)`} x="7" y="2" width="14" height="20" rx="2" fill="currentColor" /></g></g>
    </svg>
  )
}

export default PlayingCardsIcon
