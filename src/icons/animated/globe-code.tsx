import { type SVGProps, useId } from 'react'

export interface GlobeCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// View source: the brackets part, the grid is wiped off the globe and its code is typed out in its place, line by
// line; then the brackets click together, run, and the page is drawn over it again.
const css = `
.la-globe-code .la-globe-code__fx-ball { opacity: 0; }
.la-globe-code .la-globe-code__fx-code { opacity: 0; }
.la-globe-code:hover .la-globe-code__left, .la-globe-code.la-on .la-globe-code__left { animation: la-globe-code-left 1.28s both; }
.la-globe-code:hover .la-globe-code__right, .la-globe-code.la-on .la-globe-code__right { animation: la-globe-code-right 1.28s both; }
.la-globe-code:hover .la-globe-code__grid, .la-globe-code.la-on .la-globe-code__grid { animation: la-globe-code-wipe 1.28s both; }
.la-globe-code:hover .la-globe-code__page, .la-globe-code.la-on .la-globe-code__page { animation: la-globe-code-page 1.28s both; }
.la-globe-code:hover .la-globe-code__art, .la-globe-code.la-on .la-globe-code__art { animation: la-globe-code-art-hide 1.28s both; }
.la-globe-code:hover .la-globe-code__fx-ball, .la-globe-code.la-on .la-globe-code__fx-ball { animation: la-globe-code-ball-show 1.28s both; }
.la-globe-code:hover .la-globe-code__fx-code, .la-globe-code.la-on .la-globe-code__fx-code { animation: la-globe-code-code-show 1.28s both; }
.la-globe-code:hover .la-globe-code__fx-code-1, .la-globe-code.la-on .la-globe-code__fx-code-1 { animation: la-globe-code-type-1 1.28s both; }
.la-globe-code:hover .la-globe-code__fx-code-2, .la-globe-code.la-on .la-globe-code__fx-code-2 { animation: la-globe-code-type-2 1.28s both; }
.la-globe-code:hover .la-globe-code__fx-code-3, .la-globe-code.la-on .la-globe-code__fx-code-3 { animation: la-globe-code-type-3 1.28s both; }
.la-globe-code:hover .la-globe-code__fx-code-4, .la-globe-code.la-on .la-globe-code__fx-code-4 { animation: la-globe-code-type-4 1.28s both; }
@keyframes la-globe-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.38% { transform: translate(0.9px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75% { transform: translate(-0.6px, 0px); animation-timing-function: linear; }
  67.19% { transform: translate(-0.6px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { transform: translate(1px, 0px); animation-timing-function: linear; }
  78.91% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.75%, 100% { transform: none; }
}
@keyframes la-globe-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.38% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.75% { transform: translate(0.6px, 0px); animation-timing-function: linear; }
  67.19% { transform: translate(0.6px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  78.91% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.75%, 100% { transform: none; }
}
@keyframes la-globe-code-wipe {
  0% { transform: none; animation-timing-function: linear; }
  9.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translate(0px, 24px); animation-timing-function: steps(1, end); }
  25.78% { transform: translate(0px, -24px); animation-timing-function: linear; }
  75% { transform: translate(0px, -24px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.75%, 100% { transform: none; }
}
@keyframes la-globe-code-page {
  0% { transform: none; animation-timing-function: linear; }
  75% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.75% { transform: translate(0px, 24px); animation-timing-function: steps(1, end); }
  93.83%, 100% { transform: none; }
}
@keyframes la-globe-code-art-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.56% { opacity: 0; animation-timing-function: steps(1, end); }
  95.31%, 100% { opacity: 1; }
}
@keyframes la-globe-code-ball-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.56% { opacity: 1; animation-timing-function: steps(1, end); }
  95.31%, 100% { opacity: 0; }
}
@keyframes la-globe-code-code-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.16% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-globe-code-type-1 {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  14.84% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: linear; }
  21.88%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-globe-code-type-2 {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  25.78% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: linear; }
  35.16%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-globe-code-type-3 {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: linear; }
  48.44%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-globe-code-type-4 {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  50.78% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: linear; }
  57.81%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-code .la-globe-code__left, .la-globe-code .la-globe-code__right, .la-globe-code .la-globe-code__grid, .la-globe-code .la-globe-code__page, .la-globe-code .la-globe-code__art, .la-globe-code .la-globe-code__fx-ball, .la-globe-code .la-globe-code__fx-code, .la-globe-code .la-globe-code__fx-code-1, .la-globe-code .la-globe-code__fx-code-2, .la-globe-code .la-globe-code__fx-code-3, .la-globe-code .la-globe-code__fx-code-4 { animation: none !important; } }
`

export function GlobeCodeIcon({ size = 24, animate, className, ...props }: GlobeCodeIconProps) {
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
      className={`la-globe-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-globe-code-grid-${uid}`}>
          <path className="la-globe-code__grid" d="M0 0h24v24H0z" />
        </clipPath>
        <clipPath id={`la-globe-code-page-${uid}`}>
          <path className="la-globe-code__page" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
      <g className="la-globe-code__art">
        <path d="M15.861 14A14.5 14.5 0 0 1 12 22a14.48 14.48 0 0 1 0-20 10 10 0 1 0 9.888 11.5" />
        <path d="M2 12h8.5" />
      </g>
      <path className="la-globe-code__fx-ball" d="M12 2a10 10 0 1 0 9.888 11.5" />
      <g className="la-globe-code__fx-ball" clipPath={`url(#la-globe-code-grid-${uid})`}>
        <path className="la-globe-code__fx-ball-line" d="M12 2a14.48 14.48 0 0 0 0 20 14.5 14.5 0 0 0 3.861-8M2 12h8.5" />
      </g>
      <g className="la-globe-code__fx-code" clipPath={`url(#la-globe-code-page-${uid})`}>
        <path className="la-globe-code__fx-code-1" pathLength={1} d="M6.2 7.8h2.6" />
        <path className="la-globe-code__fx-code-2" pathLength={1} d="M5.2 11.6h5.4" />
        <path className="la-globe-code__fx-code-3" pathLength={1} d="M8.6 15.4h8" />
        <path className="la-globe-code__fx-code-4" pathLength={1} d="M8.6 19.1h5" />
      </g>
      <path className="la-globe-code__left" d="M15.5 10 13 7.5 15.5 5" />
      <path className="la-globe-code__right" d="M19.5 5 22 7.5 19.5 10" />
    </svg>
  )
}

export default GlobeCodeIcon
