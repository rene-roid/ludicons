import { useId, type SVGProps } from 'react'

export interface TurkishLiraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The crescent and star: the curve of the lira runs on round into a full moon, which turns solid and is eclipsed to a crescent;
// its two bars have flown off together and burst out as the star, as on the flag. Then the moon opens into the lira again.
const css = `
.la-turkish-lira { overflow: visible; }
.la-turkish-lira .la-turkish-lira__fx-ring, .la-turkish-lira .la-turkish-lira__fx-moon, .la-turkish-lira .la-turkish-lira__fx-star { opacity: 0; }
.la-turkish-lira .la-turkish-lira__fx-star-in { transform-box: view-box; transform-origin: 0px 0px; }
.la-turkish-lira .la-turkish-lira__bar1 { transform-box: view-box; transform-origin: 10px 12px; }
.la-turkish-lira .la-turkish-lira__bar2 { transform-box: view-box; transform-origin: 10px 7px; }
.la-turkish-lira .la-turkish-lira__fx-moon-core { transform-box: view-box; transform-origin: 10px 12px; }
.la-turkish-lira:hover .la-turkish-lira__stem, .la-turkish-lira.la-on .la-turkish-lira__stem { animation: la-turkish-lira-stem 1.3s both; }
.la-turkish-lira:hover .la-turkish-lira__lira, .la-turkish-lira.la-on .la-turkish-lira__lira { animation: la-turkish-lira-lira 1.3s steps(1, end) both; }
.la-turkish-lira:hover .la-turkish-lira__bar1, .la-turkish-lira.la-on .la-turkish-lira__bar1 { animation: la-turkish-lira-bar1 1.3s both; }
.la-turkish-lira:hover .la-turkish-lira__bar2, .la-turkish-lira.la-on .la-turkish-lira__bar2 { animation: la-turkish-lira-bar2 1.3s both; }
.la-turkish-lira:hover .la-turkish-lira__bars, .la-turkish-lira.la-on .la-turkish-lira__bars { animation: la-turkish-lira-bars 1.3s steps(1, end) both; }
.la-turkish-lira:hover .la-turkish-lira__fx-ring, .la-turkish-lira.la-on .la-turkish-lira__fx-ring { animation: la-turkish-lira-fx-ring 1.3s steps(1, end) both; }
.la-turkish-lira:hover .la-turkish-lira__fx-ring-in, .la-turkish-lira.la-on .la-turkish-lira__fx-ring-in { animation: la-turkish-lira-fx-ring-in 1.3s both; }
.la-turkish-lira:hover .la-turkish-lira__fx-moon, .la-turkish-lira.la-on .la-turkish-lira__fx-moon { animation: la-turkish-lira-fx-moon 1.3s steps(1, end) both; }
.la-turkish-lira:hover .la-turkish-lira__fx-moon-core, .la-turkish-lira.la-on .la-turkish-lira__fx-moon-core { animation: la-turkish-lira-fx-moon-core 1.3s both; }
.la-turkish-lira:hover .la-turkish-lira__fx-moon-shade, .la-turkish-lira.la-on .la-turkish-lira__fx-moon-shade { animation: la-turkish-lira-fx-moon-shade 1.3s both; }
.la-turkish-lira:hover .la-turkish-lira__fx-star, .la-turkish-lira.la-on .la-turkish-lira__fx-star { animation: la-turkish-lira-fx-star 1.3s steps(1, end) both; }
.la-turkish-lira:hover .la-turkish-lira__fx-star-in, .la-turkish-lira.la-on .la-turkish-lira__fx-star-in { animation: la-turkish-lira-fx-star-in 1.3s both; }
@keyframes la-turkish-lira-stem {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.63; animation-timing-function: steps(1, end); }
  80% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.63; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.92%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-turkish-lira-lira {
  0% { opacity: 1; }
  25.38% { opacity: 0; }
  67.69%, 100% { opacity: 1; }
}
@keyframes la-turkish-lira-bar1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.69% { transform: translate(7px, 0) rotate(27deg) scale(.35); animation-timing-function: steps(1, end); }
  76.15% { transform: translate(7px, 0) rotate(27deg) scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38%, 100% { transform: none; }
}
@keyframes la-turkish-lira-bar2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.69% { transform: translate(7px, 4px) rotate(117deg) scale(.35); animation-timing-function: steps(1, end); }
  76.15% { transform: translate(7px, 4px) rotate(117deg) scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38%, 100% { transform: none; }
}
@keyframes la-turkish-lira-bars {
  0% { opacity: 1; }
  17.69% { opacity: 0; }
  76.15%, 100% { opacity: 1; }
}
@keyframes la-turkish-lira-fx-ring {
  0% { opacity: 0; }
  2.31% { opacity: 1; }
  25.38% { opacity: 0; }
  67.69% { opacity: 1; }
  92.31%, 100% { opacity: 0; }
}
@keyframes la-turkish-lira-fx-ring-in {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  2.31% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.15% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.31%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@keyframes la-turkish-lira-fx-moon {
  0% { opacity: 0; }
  17.69% { opacity: 1; }
  76.15%, 100% { opacity: 0; }
}
@keyframes la-turkish-lira-fx-moon-core {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: scale(0); animation-timing-function: steps(1, end); }
  67.69% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.15%, 100% { transform: none; }
}
@keyframes la-turkish-lira-fx-moon-shade {
  0% { transform: translate(15px, -4px); animation-timing-function: steps(1, end); }
  25.38% { transform: translate(15px, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.46% { transform: none; animation-timing-function: steps(1, end); }
  56.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.69%, 100% { transform: translate(15px, -4px); }
}
@keyframes la-turkish-lira-fx-star {
  0% { opacity: 0; }
  33.08% { opacity: 1; }
  64.62%, 100% { opacity: 0; }
}
@keyframes la-turkish-lira-fx-star-in {
  0% { transform: rotate(-144deg) scale(.2); animation-timing-function: steps(1, end); }
  33.08% { transform: rotate(-144deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.92% { transform: none; animation-timing-function: steps(1, end); }
  56.92% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.62%, 100% { transform: rotate(72deg) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-turkish-lira .la-turkish-lira__stem, .la-turkish-lira .la-turkish-lira__lira, .la-turkish-lira .la-turkish-lira__bar1, .la-turkish-lira .la-turkish-lira__bar2, .la-turkish-lira .la-turkish-lira__bars, .la-turkish-lira .la-turkish-lira__fx-ring, .la-turkish-lira .la-turkish-lira__fx-ring-in, .la-turkish-lira .la-turkish-lira__fx-moon, .la-turkish-lira .la-turkish-lira__fx-moon-core, .la-turkish-lira .la-turkish-lira__fx-moon-shade, .la-turkish-lira .la-turkish-lira__fx-star, .la-turkish-lira .la-turkish-lira__fx-star-in { animation: none !important; } }
`

export function TurkishLiraIcon({ size = 24, animate, className, ...props }: TurkishLiraIconProps) {
  const id = `la-turkish-lira-${useId().replace(/\W/g, '')}`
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
      className={`la-turkish-lira${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-eclipse`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-turkish-lira__fx-moon-core" cx="10" cy="12" r="7" fill="#000" stroke="none" />
          <circle className="la-turkish-lira__fx-moon-shade" cx="13.2" cy="12" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-turkish-lira__bars">
        <path className="la-turkish-lira__bar1" d="m14 10-8 4" />
        <path className="la-turkish-lira__bar2" d="M14 5 6 9" />
      </g>
      <g className="la-turkish-lira__lira"><path className="la-turkish-lira__stem" pathLength={1} d="M18 12a8 8 0 0 1-7.003 7.937c-.547.07-.997-.385-.997-.937V4" /></g>
      <g className="la-turkish-lira__fx-ring"><path className="la-turkish-lira__fx-ring-in" pathLength={1} d="M18 12a8 8 0 1 0-7.003 7.937" /></g>
      <g className="la-turkish-lira__fx-moon"><circle className="la-turkish-lira__fx-moon-art" mask={`url(#${id}-eclipse)`} cx="10" cy="12" r="9" fill="currentColor" stroke="none" /></g>
      <g className="la-turkish-lira__fx-star"><g transform="translate(17.6 12)"><path className="la-turkish-lira__fx-star-in" fill="currentColor" strokeWidth={.6} d="M-4.30 -0.00 L-1.46 -1.06 L-1.33 -4.09 L0.56 -1.71 L3.48 -2.53 L1.80 -0.00 L3.48 2.53 L0.56 1.71 L-1.33 4.09 L-1.46 1.06z" /></g></g>
    </svg>
  )
}

export default TurkishLiraIcon
