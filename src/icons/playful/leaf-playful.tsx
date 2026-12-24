import { type SVGProps, useId } from 'react'

export interface LeafPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The very hungry caterpillar: it comes humping along the top edge of the leaf and eats it as it goes, one big
// round bite after another, stops there full, and is gone; the leaf grows back together.
const css = `
.la-leaf-playful .la-leaf-playful__clear { transform-box: view-box; transform-origin: 12.5px 12px; }
.la-leaf-playful .la-leaf-playful__fx-solid { opacity: 0; }
.la-leaf-playful .la-leaf-playful__bite-0 { transform: scale(0); transform-box: view-box; transform-origin: 17.8px 3.5px; }
.la-leaf-playful .la-leaf-playful__bite-1 { transform: scale(0); transform-box: view-box; transform-origin: 13.4px 5px; }
.la-leaf-playful .la-leaf-playful__bite-2 { transform: scale(0); transform-box: view-box; transform-origin: 9px 6.4px; }
.la-leaf-playful .la-leaf-playful__fx-seg-0 { opacity: 0; transform-origin: 0 0; }
.la-leaf-playful .la-leaf-playful__fx-seg-1 { opacity: 0; transform-origin: 0 0; }
.la-leaf-playful .la-leaf-playful__fx-seg-2 { opacity: 0; transform-origin: 0 0; }
.la-leaf-playful .la-leaf-playful__fx-seg-3 { opacity: 0; transform-origin: 0 0; }
.la-leaf-playful:hover .la-leaf-playful__fx-solid, .la-leaf-playful.la-on .la-leaf-playful__fx-solid { animation: la-leaf-playful-fx-solid 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__bite-0, .la-leaf-playful.la-on .la-leaf-playful__bite-0 { animation: la-leaf-playful-bite-0 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__bite-1, .la-leaf-playful.la-on .la-leaf-playful__bite-1 { animation: la-leaf-playful-bite-1 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__bite-2, .la-leaf-playful.la-on .la-leaf-playful__bite-2 { animation: la-leaf-playful-bite-2 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__fx-seg-0, .la-leaf-playful.la-on .la-leaf-playful__fx-seg-0 { animation: la-leaf-playful-fx-seg-0 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__fx-seg-1, .la-leaf-playful.la-on .la-leaf-playful__fx-seg-1 { animation: la-leaf-playful-fx-seg-1 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__fx-seg-2, .la-leaf-playful.la-on .la-leaf-playful__fx-seg-2 { animation: la-leaf-playful-fx-seg-2 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__fx-seg-3, .la-leaf-playful.la-on .la-leaf-playful__fx-seg-3 { animation: la-leaf-playful-fx-seg-3 1.24s both; }
.la-leaf-playful:hover .la-leaf-playful__clear, .la-leaf-playful.la-on .la-leaf-playful__clear { animation: la-leaf-playful-clear 1.24s both; }
@keyframes la-leaf-playful-clear {
  0%, 82% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-leaf-playful-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.84% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-leaf-playful-bite-0 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  15.32% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.97% { transform: none; animation-timing-function: steps(1, end); }
  67.74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.65% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-leaf-playful-bite-1 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  28.23% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.87% { transform: none; animation-timing-function: steps(1, end); }
  67.74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.65% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-leaf-playful-bite-2 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  41.13% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.77% { transform: none; animation-timing-function: steps(1, end); }
  67.74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.65% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-leaf-playful-fx-seg-0 {
  0% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: steps(1, end); }
  4.84% { opacity: 1; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.26% { opacity: 1; transform: translate(21.2px, 4.4px); animation-timing-function: linear; }
  10.89% { opacity: 1; transform: translate(21.2px, 4.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.16% { opacity: 1; transform: translate(16.9px, 4.5px); animation-timing-function: linear; }
  23.79% { opacity: 1; transform: translate(16.9px, 4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.06% { opacity: 1; transform: translate(11.7px, 5.5px); animation-timing-function: linear; }
  36.69% { opacity: 1; transform: translate(11.7px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.97% { opacity: 1; transform: translate(7px, 7.9px); animation-timing-function: linear; }
  66.13% { opacity: 1; transform: translate(7px, 7.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.77% { opacity: 1; transform: translate(7px, 7.9px) scale(.15); animation-timing-function: steps(1, end); }
  71.85% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
  100% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
}
@keyframes la-leaf-playful-fx-seg-1 {
  0% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: steps(1, end); }
  11.29% { opacity: 1; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.16% { opacity: 1; transform: translate(19.2px, 3.7px); animation-timing-function: linear; }
  23.79% { opacity: 1; transform: translate(19.2px, 3.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.06% { opacity: 1; transform: translate(14.3px, 5.1px); animation-timing-function: linear; }
  36.69% { opacity: 1; transform: translate(14.3px, 5.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.97% { opacity: 1; transform: translate(9.1px, 6.3px); animation-timing-function: linear; }
  66.13% { opacity: 1; transform: translate(9.1px, 6.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.77% { opacity: 1; transform: translate(9.1px, 6.3px) scale(.15); animation-timing-function: steps(1, end); }
  71.85% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
  100% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
}
@keyframes la-leaf-playful-fx-seg-2 {
  0% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: steps(1, end); }
  11.29% { opacity: 1; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.16% { opacity: 1; transform: translate(21.2px, 4.4px); animation-timing-function: linear; }
  23.79% { opacity: 1; transform: translate(21.2px, 4.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.06% { opacity: 1; transform: translate(16.9px, 4.5px); animation-timing-function: linear; }
  36.69% { opacity: 1; transform: translate(16.9px, 4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.97% { opacity: 1; transform: translate(11.7px, 5.5px); animation-timing-function: linear; }
  66.13% { opacity: 1; transform: translate(11.7px, 5.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.77% { opacity: 1; transform: translate(11.7px, 5.5px) scale(.15); animation-timing-function: steps(1, end); }
  71.85% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
  100% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
}
@keyframes la-leaf-playful-fx-seg-3 {
  0% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: steps(1, end); }
  24.19% { opacity: 1; transform: translate(21.6px, 4.4px) scale(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.06% { opacity: 1; transform: translate(19.2px, 3.7px); animation-timing-function: linear; }
  36.69% { opacity: 1; transform: translate(19.2px, 3.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.97% { opacity: 1; transform: translate(14.3px, 5.1px); animation-timing-function: linear; }
  66.13% { opacity: 1; transform: translate(14.3px, 5.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.77% { opacity: 1; transform: translate(14.3px, 5.1px) scale(.15); animation-timing-function: steps(1, end); }
  71.85% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
  100% { opacity: 0; transform: translate(21.6px, 4.4px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-leaf-playful .la-leaf-playful__clear, .la-leaf-playful .la-leaf-playful__fx-solid, .la-leaf-playful .la-leaf-playful__bite-0, .la-leaf-playful .la-leaf-playful__bite-1, .la-leaf-playful .la-leaf-playful__bite-2, .la-leaf-playful .la-leaf-playful__fx-seg-0, .la-leaf-playful .la-leaf-playful__fx-seg-1, .la-leaf-playful .la-leaf-playful__fx-seg-2, .la-leaf-playful .la-leaf-playful__fx-seg-3 { animation: none !important; } }
`

export function LeafPlayfulIcon({ size = 24, animate, className, ...props }: LeafPlayfulIconProps) {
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
      className={`la-leaf-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-leaf-playful-bites-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <circle className="la-leaf-playful__bite-0" cx="17.8" cy="3.5" r="4" fill="#000" stroke="none" />
          <circle className="la-leaf-playful__bite-1" cx="13.4" cy="5" r="4" fill="#000" stroke="none" />
          <circle className="la-leaf-playful__bite-2" cx="9" cy="6.4" r="4" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-leaf-playful-clear-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-leaf-playful__clear" fill="#000" stroke="none" d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
        </mask>
      </defs>
      <g mask={`url(#la-leaf-playful-bites-${uid})`}>
        <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
        <g mask={`url(#la-leaf-playful-clear-${uid})`}><path className="la-leaf-playful__fx-solid" fill="currentColor" stroke="none" d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" /></g>
      </g>
      <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />
      <g fill="currentColor" stroke="none">
        <circle className="la-leaf-playful__fx-seg-3" r="2.1" />
        <circle className="la-leaf-playful__fx-seg-2" r="2.1" />
        <circle className="la-leaf-playful__fx-seg-1" r="2.1" />
        <g className="la-leaf-playful__fx-seg-0">
          <circle className="la-leaf-playful__fx-seg-0-head" r="2.3" />
          <path className="la-leaf-playful__fx-seg-0-feelers" stroke="currentColor" strokeWidth={1.1} fill="none" d="M-.8-1.5-1.5-3.3M.6-1.6.8-3.4" />
        </g>
      </g>
    </svg>
  )
}

export default LeafPlayfulIcon
