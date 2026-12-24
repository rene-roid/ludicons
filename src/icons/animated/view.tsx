import { type SVGProps } from 'react'

export interface ViewIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Comes into view: the eye shuts to a line and the frame closes in on it from above and below; then the eye opens wide with a big
// solid iris, and the frame springs open with it. The lids move through three drawn poses, so the line keeps its weight.
const css = `
.la-view .la-view__fx-half, .la-view .la-view__fx-near, .la-view .la-view__fx-shut { opacity: 0; }
.la-view .la-view__pupil { transform-box: view-box; transform-origin: 12px 12px; }
.la-view:hover .la-view__lids, .la-view.la-on .la-view__lids { animation: la-view-lids 0.96s both; }
.la-view:hover .la-view__fx-half, .la-view.la-on .la-view__fx-half { animation: la-view-half 0.96s both; }
.la-view:hover .la-view__fx-near, .la-view.la-on .la-view__fx-near { animation: la-view-near 0.96s both; }
.la-view:hover .la-view__fx-shut, .la-view.la-on .la-view__fx-shut { animation: la-view-shut 0.96s both; }
.la-view:hover .la-view__pupil, .la-view.la-on .la-view__pupil { animation: la-view-pupil 0.96s both; }
.la-view:hover .la-view__top, .la-view.la-on .la-view__top { animation: la-view-top 0.96s both; }
.la-view:hover .la-view__bottom, .la-view.la-on .la-view__bottom { animation: la-view-bottom 0.96s both; }
@keyframes la-view-lids {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.25% { opacity: 0; animation-timing-function: steps(1, end); }
  44.27%, 100% { opacity: 1; }
}
@keyframes la-view-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.25% { opacity: 1; animation-timing-function: steps(1, end); }
  10.94% { opacity: 0; animation-timing-function: steps(1, end); }
  41.15% { opacity: 1; animation-timing-function: steps(1, end); }
  44.27%, 100% { opacity: 0; }
}
@keyframes la-view-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.94% { opacity: 1; animation-timing-function: steps(1, end); }
  15.63% { opacity: 0; animation-timing-function: steps(1, end); }
  38.02% { opacity: 1; animation-timing-function: steps(1, end); }
  41.15%, 100% { opacity: 0; }
}
@keyframes la-view-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.63% { opacity: 1; animation-timing-function: steps(1, end); }
  38.02%, 100% { opacity: 0; }
}
@keyframes la-view-pupil {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  11.46% { opacity: 0; transform: scale(.8); animation-timing-function: steps(1, end); }
  41.15% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.25%, 72.92% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-view-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 37.5% { transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.17%, 72.92% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@keyframes la-view-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 37.5% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.17%, 72.92% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-view .la-view__lids, .la-view .la-view__fx-half, .la-view .la-view__fx-near, .la-view .la-view__fx-shut, .la-view .la-view__pupil, .la-view .la-view__top, .la-view .la-view__bottom { animation: none !important; } }
`

export function ViewIcon({ size = 24, animate, className, ...props }: ViewIconProps) {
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
      className={`la-view${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-view__bottom" d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
      <path className="la-view__top" d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" />
      <circle className="la-view__pupil" cx="12" cy="12" r="1" />
      <path className="la-view__lids" d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
      <path className="la-view__fx-half" d="M18.94 12.2C19.02 12.07 19.02 11.93 18.94 11.8C17.79 10.11 15.05 9 12 9C8.95 9 6.21 10.11 5.06 11.8C4.98 11.93 4.98 12.07 5.06 12.2C6.21 13.89 8.95 15 12 15C15.05 15 17.79 13.89 18.94 12.2Z" />
      <path className="la-view__fx-near" d="M18.94 12.08C19.02 12.03 19.02 11.97 18.94 11.92C17.79 11.21 15.05 10.75 12 10.75C8.95 10.75 6.21 11.21 5.06 11.92C4.98 11.97 4.98 12.03 5.06 12.08C6.21 12.79 8.95 13.25 12 13.25C15.05 13.25 17.79 12.79 18.94 12.08Z" />
      <path className="la-view__fx-shut" d="M5.1 12h13.8" />
    </svg>
  )
}

export default ViewIcon
