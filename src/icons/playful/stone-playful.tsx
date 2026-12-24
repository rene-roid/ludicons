import { type SVGProps, useId } from 'react'

export interface StonePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Geode: a rock hammer swings in and cracks it, chips fly, the whole near face breaks open, and the dull stone turns out
// to be hollow and full of crystals that glitter in the dark one after another. Then it is just a stone again.
const css = `
.la-stone-playful { overflow: visible; }
.la-stone-playful .la-stone-playful__fx-hammer { transform-box: view-box; transform-origin: 7px -3.8px; }
.la-stone-playful .la-stone-playful__fx-hammer, .la-stone-playful .la-stone-playful__fx-chip-0, .la-stone-playful .la-stone-playful__fx-chip-1 { opacity: 0; }
.la-stone-playful .la-stone-playful__fx-chip-0, .la-stone-playful .la-stone-playful__fx-chip-1 { transform-box: fill-box; transform-origin: center; }
.la-stone-playful .la-stone-playful__fx-open { transform-box: view-box; transform-origin: 5px 8px; transform: scale(0); }
.la-stone-playful .la-stone-playful__crystal-0, .la-stone-playful .la-stone-playful__crystal-1, .la-stone-playful .la-stone-playful__crystal-2 { transform-box: fill-box; transform-origin: center; }
.la-stone-playful:hover .la-stone-playful__fx-hammer, .la-stone-playful.la-on .la-stone-playful__fx-hammer { animation: la-stone-playful-fx-hammer 1.2s both; }
.la-stone-playful:hover .la-stone-playful__stone, .la-stone-playful.la-on .la-stone-playful__stone { animation: la-stone-playful-stone 1.2s both; }
.la-stone-playful:hover .la-stone-playful__fx-open, .la-stone-playful.la-on .la-stone-playful__fx-open { animation: la-stone-playful-fx-open 1.2s both; }
.la-stone-playful:hover .la-stone-playful__crystal-0, .la-stone-playful.la-on .la-stone-playful__crystal-0 { animation: la-stone-playful-crystal-0 1.2s both; }
.la-stone-playful:hover .la-stone-playful__crystal-1, .la-stone-playful.la-on .la-stone-playful__crystal-1 { animation: la-stone-playful-crystal-1 1.2s both; }
.la-stone-playful:hover .la-stone-playful__crystal-2, .la-stone-playful.la-on .la-stone-playful__crystal-2 { animation: la-stone-playful-crystal-1 1.2s both; }
.la-stone-playful:hover .la-stone-playful__fx-chip-0, .la-stone-playful.la-on .la-stone-playful__fx-chip-0 { animation: la-stone-playful-fx-chip-0 1.2s both; }
.la-stone-playful:hover .la-stone-playful__fx-chip-1, .la-stone-playful.la-on .la-stone-playful__fx-chip-1 { animation: la-stone-playful-fx-chip-1 1.2s both; }
@keyframes la-stone-playful-fx-hammer {
  0% { opacity: 0; transform: rotate(16deg); animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { opacity: 1; transform: rotate(38deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.17%, 24.17% { opacity: 1; transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { opacity: 1; transform: rotate(34deg); animation-timing-function: steps(1, end); }
  36.67%, 100% { opacity: 0; transform: rotate(34deg); }
}
@keyframes la-stone-playful-stone {
  0%, 19% { transform: none; animation-timing-function: steps(1, end); }
  19.17% { transform: translate(1px, .6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 100% { transform: none; }
}
@keyframes la-stone-playful-fx-open {
  0%, 19.17% { transform: scale(0); animation-timing-function: ease-out; }
  28.33%, 81.67% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: scale(0); }
}
@keyframes la-stone-playful-crystal-0 {
  0%, 27.5% { transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: scale(.5); animation-timing-function: steps(1, end); }
  99.17%, 100% { transform: none; }
}
@keyframes la-stone-playful-crystal-1 {
  0%, 33.33% { transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65% { transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.5% { transform: scale(1.1); animation-timing-function: steps(1, end); }
  99.17%, 100% { transform: none; }
}
@keyframes la-stone-playful-fx-chip-0 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  19.58% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  35% { opacity: 1; transform: translate(-2.5px, 6px) rotate(160deg); animation-timing-function: steps(1, end); }
  35.08%, 100% { opacity: 0; transform: translate(-2.5px, 6px); }
}
@keyframes la-stone-playful-fx-chip-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  19.58% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  33.33% { opacity: 1; transform: translate(3px, -3.5px) rotate(160deg); animation-timing-function: steps(1, end); }
  33.42%, 100% { opacity: 0; transform: translate(3px, -3.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-stone-playful .la-stone-playful__fx-hammer, .la-stone-playful .la-stone-playful__stone, .la-stone-playful .la-stone-playful__fx-open, .la-stone-playful .la-stone-playful__crystal-0, .la-stone-playful .la-stone-playful__crystal-1, .la-stone-playful .la-stone-playful__crystal-2, .la-stone-playful .la-stone-playful__fx-chip-0, .la-stone-playful .la-stone-playful__fx-chip-1 { animation: none !important; } }
`

export function StonePlayfulIcon({ size = 24, animate, className, ...props }: StonePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const crystalsId = `la-stone-playful-crystals-${uid}`
  const hollowId = `la-stone-playful-hollow-${uid}`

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
      className={`la-stone-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={hollowId}>
          <circle className="la-stone-playful__fx-open" cx="5" cy="8" r="17" />
        </clipPath>
        <mask id={crystalsId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-stone-playful__crystal-0" fill="#000" stroke="none" d="M8.2 8.6L9.08 11.72 12.2 12.6L9.08 13.48 8.2 16.6L7.32 13.48 4.199999999999999 12.6L7.32 11.72Z" />
          <path className="la-stone-playful__crystal-1" fill="#000" stroke="none" d="M10.6 15.5L11.15 17.45 13.1 18L11.15 18.55 10.6 20.5L10.05 18.55 8.1 18L10.05 17.45Z" />
          <path className="la-stone-playful__crystal-2" fill="#000" stroke="none" d="M8.7 3.9000000000000004L9.21 5.69 11.0 6.2L9.21 6.71 8.7 8.5L8.19 6.71 6.3999999999999995 6.2L8.19 5.69Z" />
        </mask>
      </defs>
      <g className="la-stone-playful__stone">
        <g clipPath={`url(#${hollowId})`}>
          <path className="la-stone-playful__fx-open-hollow" mask={`url(#${crystalsId})`} fill="currentColor" stroke="none" d="M8.47 2.302A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 2.211.672L14 12Z" />
        </g>
        <path d="M11.264 2.205A4 4 0 0 0 6.42 4.211l-4 8a4 4 0 0 0 1.359 5.117l6 4a4 4 0 0 0 4.438 0l6-4a4 4 0 0 0 1.576-4.592l-2-6a4 4 0 0 0-2.53-2.53z" />
        <path d="M11.99 22 14 12l7.822 3.184" />
        <path d="M14 12 8.47 2.302" />
      </g>
      <path className="la-stone-playful__fx-chip-0" fill="currentColor" stroke="none" d="M2.2 9.2 4 8.4l.6 1.9-1.6.7z" />
      <path className="la-stone-playful__fx-chip-1" fill="currentColor" stroke="none" d="M5.2 3.2 6.4 1.8 7.4 3l-1 1.2z" />
      <g className="la-stone-playful__fx-hammer">
        <path className="la-stone-playful__fx-hammer-handle" d="M2.6 5 7-3.8" />
        <path className="la-stone-playful__fx-hammer-head" fill="currentColor" strokeWidth={1} d="M4.52 4.51L3.36 6.83 1.21 5.76 -0.84 3.84 2.38 3.44Z" />
      </g>
    </svg>
  )
}

export default StonePlayfulIcon
