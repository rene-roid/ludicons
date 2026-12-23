import type { SVGProps } from 'react'

export interface TriangleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The all-seeing eye: an eye opens in the triangle, looks one way, then the other, blinks at you and closes again.
const css = `
.la-triangle .la-triangle__fx-lids, .la-triangle .la-triangle__fx-pupil { opacity: 0; }
.la-triangle .la-triangle__lids { transform-box: view-box; transform-origin: 12px 14.3px; }
.la-triangle:hover .la-triangle__lids, .la-triangle.la-on .la-triangle__lids { animation: la-triangle-open 1.3s both; }
.la-triangle:hover .la-triangle__fx-lids, .la-triangle.la-on .la-triangle__fx-lids { animation: la-triangle-seen 1.3s both, la-triangle-line 1.3s both; }
.la-triangle:hover .la-triangle__pupil, .la-triangle.la-on .la-triangle__pupil { animation: la-triangle-look 1.3s both; }
.la-triangle:hover .la-triangle__fx-pupil, .la-triangle.la-on .la-triangle__fx-pupil { animation: la-triangle-pupil-on 1.3s both; }
@keyframes la-triangle-open {
  0%, 4% { transform: scaleY(.05); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  15%, 66% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69% { transform: scaleY(.08); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  75%, 82% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { transform: scaleY(.05); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-triangle-seen {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  92% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-triangle-line {
  0% { stroke-width: 1.7; }
  100% { stroke-width: 1.7; }
}
@keyframes la-triangle-look {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  25%, 36% { transform: translate(-1.9px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  45%, 55% { transform: translate(1.9px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-triangle-pupil-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  68% { opacity: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; animation-timing-function: steps(1, end); }
  89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle .la-triangle__lids, .la-triangle .la-triangle__fx-lids, .la-triangle .la-triangle__pupil, .la-triangle .la-triangle__fx-pupil { animation: none !important; } }
`

export function TriangleIcon({ size = 24, animate, className, ...props }: TriangleIconProps) {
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
      className={`la-triangle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <g className="la-triangle__lids"><path className="la-triangle__fx-lids" d="M7.7 14.4Q12 7.4 16.3 14.4Q12 21.4 7.7 14.4Z" /></g>
      <g className="la-triangle__pupil"><circle className="la-triangle__fx-pupil" cx="12" cy="14.4" r="1.5" fill="currentColor" stroke="none" /></g>
    </svg>
  )
}

export default TriangleIcon
