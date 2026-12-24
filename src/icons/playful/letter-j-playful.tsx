import { type SVGProps, useId } from 'react'

export interface LetterJPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// J is for jellyfish: the hook of the J uncurls into a long tentacle, a big dark bell with two bright eyes puffs up
// on top of it and three more tentacles drop out, and it swims, squeeze and glide, squeeze and glide; then it all
// curls up into a J again.
const css = `
.la-letter-j-playful .la-letter-j-playful__swim { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-j-playful .la-letter-j-playful__bell { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__fx-bell { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__fx-one, .la-letter-j-playful .la-letter-j-playful__fx-two, .la-letter-j-playful .la-letter-j-playful__fx-three, .la-letter-j-playful .la-letter-j-playful__fx-bell { opacity: 0; }
.la-letter-j-playful .la-letter-j-playful__fx-long0, .la-letter-j-playful .la-letter-j-playful__fx-long1, .la-letter-j-playful .la-letter-j-playful__fx-long2, .la-letter-j-playful .la-letter-j-playful__fx-long3, .la-letter-j-playful .la-letter-j-playful__fx-long4, .la-letter-j-playful .la-letter-j-playful__fx-long5, .la-letter-j-playful .la-letter-j-playful__fx-long6, .la-letter-j-playful .la-letter-j-playful__fx-long7, .la-letter-j-playful .la-letter-j-playful__fx-long8, .la-letter-j-playful .la-letter-j-playful__fx-long9, .la-letter-j-playful .la-letter-j-playful__fx-long10, .la-letter-j-playful .la-letter-j-playful__fx-long11, .la-letter-j-playful .la-letter-j-playful__fx-long12, .la-letter-j-playful .la-letter-j-playful__fx-long13, .la-letter-j-playful .la-letter-j-playful__fx-long14 { opacity: 0; }
.la-letter-j-playful:hover .la-letter-j-playful__letter, .la-letter-j-playful.la-on .la-letter-j-playful__letter { animation: la-letter-j-playful-letter 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-bell, .la-letter-j-playful.la-on .la-letter-j-playful__fx-bell { animation: la-letter-j-playful-show-bell 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__bell, .la-letter-j-playful.la-on .la-letter-j-playful__bell { animation: la-letter-j-playful-bell 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__swim, .la-letter-j-playful.la-on .la-letter-j-playful__swim { animation: la-letter-j-playful-swim 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-one, .la-letter-j-playful.la-on .la-letter-j-playful__fx-one { animation: la-letter-j-playful-show-one 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-two, .la-letter-j-playful.la-on .la-letter-j-playful__fx-two { animation: la-letter-j-playful-show-two 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-three, .la-letter-j-playful.la-on .la-letter-j-playful__fx-three { animation: la-letter-j-playful-show-three 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long0, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long0 { animation: la-letter-j-playful-long0 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long1, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long1 { animation: la-letter-j-playful-long1 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long2, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long2 { animation: la-letter-j-playful-long2 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long3, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long3 { animation: la-letter-j-playful-long3 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long4, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long4 { animation: la-letter-j-playful-long4 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long5, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long5 { animation: la-letter-j-playful-long5 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long6, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long6 { animation: la-letter-j-playful-long6 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long7, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long7 { animation: la-letter-j-playful-long7 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long8, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long8 { animation: la-letter-j-playful-long8 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long9, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long9 { animation: la-letter-j-playful-long9 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long10, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long10 { animation: la-letter-j-playful-long10 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long11, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long11 { animation: la-letter-j-playful-long11 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long12, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long12 { animation: la-letter-j-playful-long12 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long13, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long13 { animation: la-letter-j-playful-long13 1.5s steps(1, end) both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-long14, .la-letter-j-playful.la-on .la-letter-j-playful__fx-long14 { animation: la-letter-j-playful-long14 1.5s steps(1, end) both; }
@keyframes la-letter-j-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.333% { opacity: 0; animation-timing-function: steps(1, end); }
  94.667%, 100% { opacity: 1; }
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
@keyframes la-letter-j-playful-long0 {
  0% { opacity: 0; }
  1.33% { opacity: 1; }
  3.21% { opacity: 0; }
  90.41% { opacity: 1; }
  94.67% { opacity: 0; }
}
@keyframes la-letter-j-playful-long1 {
  0% { opacity: 0; }
  3.21% { opacity: 1; }
  4.27% { opacity: 0; }
  88.11% { opacity: 1; }
  90.41% { opacity: 0; }
}
@keyframes la-letter-j-playful-long2 {
  0% { opacity: 0; }
  4.27% { opacity: 1; }
  4.93% { opacity: 0; }
  86.81% { opacity: 1; }
  88.11% { opacity: 0; }
}
@keyframes la-letter-j-playful-long3 {
  0% { opacity: 0; }
  4.93% { opacity: 1; }
  5.45% { opacity: 0; }
  85.89% { opacity: 1; }
  86.81% { opacity: 0; }
}
@keyframes la-letter-j-playful-long4 {
  0% { opacity: 0; }
  5.45% { opacity: 1; }
  5.97% { opacity: 0; }
  85.17% { opacity: 1; }
  85.89% { opacity: 0; }
}
@keyframes la-letter-j-playful-long5 {
  0% { opacity: 0; }
  5.97% { opacity: 1; }
  6.53% { opacity: 0; }
  84.59% { opacity: 1; }
  85.17% { opacity: 0; }
}
@keyframes la-letter-j-playful-long6 {
  0% { opacity: 0; }
  6.53% { opacity: 1; }
  7.21% { opacity: 0; }
  84.07% { opacity: 1; }
  84.59% { opacity: 0; }
}
@keyframes la-letter-j-playful-long7 {
  0% { opacity: 0; }
  7.21% { opacity: 1; }
  8.07% { opacity: 0; }
  83.57% { opacity: 1; }
  84.07% { opacity: 0; }
}
@keyframes la-letter-j-playful-long8 {
  0% { opacity: 0; }
  8.07% { opacity: 1; }
  9.31% { opacity: 0; }
  83.03% { opacity: 1; }
  83.57% { opacity: 0; }
}
@keyframes la-letter-j-playful-long9 {
  0% { opacity: 0; }
  9.31% { opacity: 1; }
  11.51% { opacity: 0; }
  82.37% { opacity: 1; }
  83.03% { opacity: 0; }
}
@keyframes la-letter-j-playful-long10 {
  0% { opacity: 0; }
  11.51% { opacity: 1; }
  19.77% { opacity: 0; }
  41.89% { opacity: 1; }
  47.47% { opacity: 0; }
  64.55% { opacity: 1; }
  82.37% { opacity: 0; }
}
@keyframes la-letter-j-playful-long11 {
  0% { opacity: 0; }
  19.77% { opacity: 1; }
  23.01% { opacity: 0; }
  39.85% { opacity: 1; }
  41.89% { opacity: 0; }
  47.47% { opacity: 1; }
  49.51% { opacity: 0; }
  62.51% { opacity: 1; }
  64.55% { opacity: 0; }
}
@keyframes la-letter-j-playful-long12 {
  0% { opacity: 0; }
  23.01% { opacity: 1; }
  25.67% { opacity: 0; }
  38.17% { opacity: 1; }
  39.85% { opacity: 0; }
  49.51% { opacity: 1; }
  51.17% { opacity: 0; }
  60.85% { opacity: 1; }
  62.51% { opacity: 0; }
}
@keyframes la-letter-j-playful-long13 {
  0% { opacity: 0; }
  25.67% { opacity: 1; }
  28.91% { opacity: 0; }
  36.13% { opacity: 1; }
  38.17% { opacity: 0; }
  51.17% { opacity: 1; }
  53.23% { opacity: 0; }
  58.79% { opacity: 1; }
  60.85% { opacity: 0; }
}
@keyframes la-letter-j-playful-long14 {
  0% { opacity: 0; }
  28.91% { opacity: 1; }
  36.13% { opacity: 0; }
  53.23% { opacity: 1; }
  58.79% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-j-playful .la-letter-j-playful__letter, .la-letter-j-playful .la-letter-j-playful__fx-bell, .la-letter-j-playful .la-letter-j-playful__bell, .la-letter-j-playful .la-letter-j-playful__swim, .la-letter-j-playful .la-letter-j-playful__fx-one, .la-letter-j-playful .la-letter-j-playful__fx-two, .la-letter-j-playful .la-letter-j-playful__fx-three, .la-letter-j-playful .la-letter-j-playful__fx-long0, .la-letter-j-playful .la-letter-j-playful__fx-long1, .la-letter-j-playful .la-letter-j-playful__fx-long2, .la-letter-j-playful .la-letter-j-playful__fx-long3, .la-letter-j-playful .la-letter-j-playful__fx-long4, .la-letter-j-playful .la-letter-j-playful__fx-long5, .la-letter-j-playful .la-letter-j-playful__fx-long6, .la-letter-j-playful .la-letter-j-playful__fx-long7, .la-letter-j-playful .la-letter-j-playful__fx-long8, .la-letter-j-playful .la-letter-j-playful__fx-long9, .la-letter-j-playful .la-letter-j-playful__fx-long10, .la-letter-j-playful .la-letter-j-playful__fx-long11, .la-letter-j-playful .la-letter-j-playful__fx-long12, .la-letter-j-playful .la-letter-j-playful__fx-long13, .la-letter-j-playful .la-letter-j-playful__fx-long14 { animation: none !important; } }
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
        <path className="la-letter-j-playful__fx-long0" d="M17 4C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.24 20 7 17.76 7 15" />
        <path className="la-letter-j-playful__fx-long1" d="M16.95 4.7C17.09 8 17.09 11.75 16.95 15.05C16.81 17.68 14.79 19.85 12.45 20C9.97 20.03 7.95 18.04 7.95 15.6" />
        <path className="la-letter-j-playful__fx-long2" d="M16.9 5.4C17.18 8.5 17.18 12 16.9 15.1C16.62 17.61 14.83 19.7 12.9 20C10.69 20.06 8.9 18.33 8.9 16.2" />
        <path className="la-letter-j-playful__fx-long3" d="M16.85 6.1C17.27 9 17.27 12.25 16.85 15.15C16.43 17.53 14.86 19.55 13.35 20C11.42 20.09 9.85 18.61 9.85 16.8" />
        <path className="la-letter-j-playful__fx-long4" d="M16.8 6.8C17.36 9.5 17.36 12.5 16.8 15.2C16.24 17.46 14.9 19.4 13.8 20C12.14 20.12 10.8 18.9 10.8 17.4" />
        <path className="la-letter-j-playful__fx-long5" d="M16.75 7.5C17.45 10 17.45 12.75 16.75 15.25C16.05 17.38 14.93 19.25 14.25 20C12.87 20.15 11.75 19.18 11.75 18" />
        <path className="la-letter-j-playful__fx-long6" d="M16.7 8.2C17.54 10.5 17.54 13 16.7 15.3C15.86 17.3 14.96 19.1 14.7 20C13.6 20.18 12.7 19.46 12.7 18.6" />
        <path className="la-letter-j-playful__fx-long7" d="M16.65 8.9C17.63 11 17.63 13.25 16.65 15.35C15.67 17.23 15 18.95 15.15 20C14.32 20.21 13.65 19.75 13.65 19.2" />
        <path className="la-letter-j-playful__fx-long8" d="M16.6 9.6C17.72 11.5 17.72 13.5 16.6 15.4C15.48 17.15 15.03 18.8 15.6 20C15.05 20.24 14.6 20.03 14.6 19.8" />
        <path className="la-letter-j-playful__fx-long9" d="M16.55 10.3C17.81 12 17.81 13.75 16.55 15.45C15.29 17.08 15.07 18.65 16.05 20C15.77 20.27 15.55 20.32 15.55 20.4" />
        <path className="la-letter-j-playful__fx-long10" d="M16.5 11C17.9 12.5 17.9 14 16.5 15.5C15.1 17 15.1 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21" />
        <path className="la-letter-j-playful__fx-long11" d="M16.5 11C17.2 12.5 17.2 14 16.5 15.5C15.8 17 15.8 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21" />
        <path className="la-letter-j-playful__fx-long12" d="M16.5 11C16.5 12.5 16.5 14 16.5 15.5C16.5 17 16.5 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21" />
        <path className="la-letter-j-playful__fx-long13" d="M16.5 11C15.8 12.5 15.8 14 16.5 15.5C17.2 17 17.2 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21" />
        <path className="la-letter-j-playful__fx-long14" d="M16.5 11C15.1 12.5 15.1 14 16.5 15.5C17.9 17 17.9 18.5 16.5 20C16.5 20.3 16.5 20.6 16.5 21" />
        <g className="la-letter-j-playful__bell">
          <path className="la-letter-j-playful__fx-bell" mask={`url(#la-letter-j-playful-eyes-${uid})`} fill="currentColor" d="M5 11.2a7 7.7 0 0 1 14 0c-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterJPlayfulIcon
