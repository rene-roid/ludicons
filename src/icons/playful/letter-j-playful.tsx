import { type SVGProps, useId } from 'react'

export interface LetterJPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// J is for jellyfish: the hook of the J uncurls into a long tentacle, a big dark bell with two bright eyes puffs
// up on top of it and three more tentacles drop out, and it swims, squeeze and glide, squeeze and glide; then it
// all curls up into a J again.
const css = `
.la-letter-j-playful .la-letter-j-playful__swim { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-j-playful .la-letter-j-playful__bell { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__fx-bell { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__pop { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__fx-one, .la-letter-j-playful .la-letter-j-playful__fx-two, .la-letter-j-playful .la-letter-j-playful__fx-three, .la-letter-j-playful .la-letter-j-playful__fx-long, .la-letter-j-playful .la-letter-j-playful__fx-bell { opacity: 0; }
.la-letter-j-playful:hover .la-letter-j-playful__letter, .la-letter-j-playful.la-on .la-letter-j-playful__letter { animation: la-letter-j-playful-letter 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long { animation: la-letter-j-playful-show-long 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-bell, .la-letter-j-playful.la-on .la-letter-j-playful__fx-bell { animation: la-letter-j-playful-show-bell 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__bell, .la-letter-j-playful.la-on .la-letter-j-playful__bell { animation: la-letter-j-playful-bell 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__swim, .la-letter-j-playful.la-on .la-letter-j-playful__swim { animation: la-letter-j-playful-swim 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-one, .la-letter-j-playful.la-on .la-letter-j-playful__fx-one { animation: la-letter-j-playful-show-one 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-two, .la-letter-j-playful.la-on .la-letter-j-playful__fx-two { animation: la-letter-j-playful-show-two 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-three, .la-letter-j-playful.la-on .la-letter-j-playful__fx-three { animation: la-letter-j-playful-show-three 1.5s both; }
@keyframes la-letter-j-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.333% { opacity: 0; animation-timing-function: steps(1, end); }
  94.667%, 100% { opacity: 1; }
}
@keyframes la-letter-j-playful-show-long {
  0% { opacity: 0; d: path("M17 4C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.24 20 7 17.76 7 15"); animation-timing-function: steps(1, end); }
  1.333% { opacity: 1; d: path("M17 4C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.24 20 7 17.76 7 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.333% { opacity: 1; d: path("M16.5 11C17.9 12.5 17.9 14 16.5 15.5C15.1 17 15.1 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21"); animation-timing-function: ease-in-out; }
  33.333% { opacity: 1; d: path("M16.5 11C15.1 12.5 15.1 14 16.5 15.5C17.9 17 17.9 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21"); animation-timing-function: ease-in-out; }
  44.667% { opacity: 1; d: path("M16.5 11C17.9 12.5 17.9 14 16.5 15.5C15.1 17 15.1 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21"); animation-timing-function: ease-in-out; }
  56% { opacity: 1; d: path("M16.5 11C15.1 12.5 15.1 14 16.5 15.5C17.9 17 17.9 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21"); animation-timing-function: ease-in-out; }
  67.333% { opacity: 1; d: path("M16.5 11C17.9 12.5 17.9 14 16.5 15.5C15.1 17 15.1 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21"); animation-timing-function: ease-in-out; }
  79.333% { opacity: 1; d: path("M16.5 11C15.1 12.5 15.1 14 16.5 15.5C17.9 17 17.9 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.333% { opacity: 1; d: path("M17 4C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.24 20 7 17.76 7 15"); animation-timing-function: steps(1, end); }
  94.667%, 100% { opacity: 0; d: path("M17 4C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.24 20 7 17.76 7 15"); }
}
@keyframes la-letter-j-playful-show-bell {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.667% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  84.067%, 100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-letter-j-playful-bell {
  0% { transform: none; animation-timing-function: linear; }
  24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.333% { transform: scale(.84, 1.1); animation-timing-function: ease-in-out; }
  44% { transform: none; animation-timing-function: linear; }
  46.667% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: scale(.84, 1.1); animation-timing-function: ease-in-out; }
  66.667%, 100% { transform: none; }
}
@keyframes la-letter-j-playful-swim {
  0% { transform: none; animation-timing-function: linear; }
  15.333% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.667% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.667% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.333% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.333%, 100% { transform: none; }
}
@keyframes la-letter-j-playful-show-one {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  77.333% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.667% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  82.733%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@keyframes la-letter-j-playful-show-two {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  77.333% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.667% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  82.733%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@keyframes la-letter-j-playful-show-three {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  77.333% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.667% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  82.733%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-j-playful .la-letter-j-playful__letter, .la-letter-j-playful .la-letter-j-playful__fx-long, .la-letter-j-playful .la-letter-j-playful__fx-bell, .la-letter-j-playful .la-letter-j-playful__bell, .la-letter-j-playful .la-letter-j-playful__swim, .la-letter-j-playful .la-letter-j-playful__fx-one, .la-letter-j-playful .la-letter-j-playful__fx-two, .la-letter-j-playful .la-letter-j-playful__fx-three { animation: none !important; } }
`

export function LetterJPlayfulIcon({ size = 24, animate, className, ...props }: LetterJPlayfulIconProps) {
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
      className={`la-letter-j-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-j-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="9.2" cy="8" r="1.3" fill="#000" stroke="none" />
          <circle cx="14.8" cy="8" r="1.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-letter-j-playful__letter" d="M17 4v11a5 5 0 0 1-10 0" />
      <g className="la-letter-j-playful__swim">
        <path className="la-letter-j-playful__fx-one" pathLength={1} d="M7.5 11C8.8 13 8.8 14 7.5 15.7C6.2 17.3 6.2 18.3 7.5 20" />
        <path className="la-letter-j-playful__fx-two" pathLength={1} d="M10.5 11C11.8 13 11.8 14 10.5 15.7C9.2 17.3 9.2 18.3 10.5 20" />
        <path className="la-letter-j-playful__fx-three" pathLength={1} d="M13.5 11C14.8 13 14.8 14 13.5 15.7C12.2 17.3 12.2 18.3 13.5 20" />
        <path className="la-letter-j-playful__fx-long" d="M17 4C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.24 20 7 17.76 7 15" />
        <g className="la-letter-j-playful__bell">
          <path className="la-letter-j-playful__fx-bell" mask={`url(#la-letter-j-playful-eyes-${uid})`} fill="currentColor" d="M5 11.2a7 7.7 0 0 1 14 0c-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterJPlayfulIcon
