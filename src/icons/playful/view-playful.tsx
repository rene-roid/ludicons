import { type SVGProps, useId } from 'react'

export interface ViewPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What a view: the eye shuts, its closed lid sinks and is the horizon, and between the brackets a big sun comes up
// over the sea with its rays out; it goes down again, the horizon rises and the eye opens.
const css = `
.la-view-playful .la-view-playful__fx-dawn { opacity: 0; }
.la-view-playful .la-view-playful__fx-dawn-rays { transform-box: view-box; transform-origin: 12px 14.6px; }
.la-view-playful .la-view-playful__fx-half { opacity: 0; }
.la-view-playful .la-view-playful__fx-near { opacity: 0; }
.la-view-playful .la-view-playful__fx-shut { opacity: 0; }
.la-view-playful .la-view-playful__lids, .la-view-playful .la-view-playful__pupil, .la-view-playful .la-view-playful__fx-half, .la-view-playful .la-view-playful__fx-near { transform-box: view-box; transform-origin: 12px 12px; }
.la-view-playful .la-view-playful__fx-wide { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-view-playful:hover .la-view-playful__fx-wide, .la-view-playful.la-on .la-view-playful__fx-wide { animation: la-view-playful-wide 1.35s both; }
.la-view-playful:hover .la-view-playful__lids, .la-view-playful.la-on .la-view-playful__lids { animation: la-view-playful-blink 1.35s both; }
.la-view-playful:hover .la-view-playful__eye, .la-view-playful.la-on .la-view-playful__eye { animation: la-view-playful-sink 1.35s both; }
.la-view-playful:hover .la-view-playful__pupil, .la-view-playful.la-on .la-view-playful__pupil { animation: la-view-playful-pupil-hide 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-dawn, .la-view-playful.la-on .la-view-playful__fx-dawn { animation: la-view-playful-dawn-show 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-sun, .la-view-playful.la-on .la-view-playful__fx-dawn-sun { animation: la-view-playful-rise 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-rays, .la-view-playful.la-on .la-view-playful__fx-dawn-rays { animation: la-view-playful-rays 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-sea, .la-view-playful.la-on .la-view-playful__fx-dawn-sea { animation: la-view-playful-sea 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-half, .la-view-playful.la-on .la-view-playful__fx-half { animation: la-view-playful-half 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-near, .la-view-playful.la-on .la-view-playful__fx-near { animation: la-view-playful-near 1.35s both; }
.la-view-playful:hover .la-view-playful__fx-shut, .la-view-playful.la-on .la-view-playful__fx-shut { animation: la-view-playful-shut 1.35s both; }
@keyframes la-view-playful-blink {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  2.48% { opacity: 1; transform: scaleY(.917); animation-timing-function: steps(1, end); }
  2.5% { opacity: 0; transform: scaleY(.917); animation-timing-function: steps(1, end); }
  91% { opacity: 1; transform: scaleY(.917); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  98%, 100% { opacity: 1; transform: none; }
}
@keyframes la-view-playful-sink {
  0%, 15.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.6%, 68% { transform: translate(0px, 2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79%, 100% { transform: none; }
}
@keyframes la-view-playful-pupil-hide {
  0%, 2% { opacity: 1; transform: none; animation-timing-function: linear; }
  8% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  10% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  81% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  92%, 100% { opacity: 1; transform: none; }
}
@keyframes la-view-playful-dawn-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.2% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-view-playful-rise {
  0% { transform: translate(0px, 5.5px); animation-timing-function: linear; }
  23.2% { transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: translate(0px, 5.5px); }
}
@keyframes la-view-playful-rays {
  0% { opacity: 0; stroke-dasharray: 1.7 9; stroke-dashoffset: 1.7; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; stroke-dasharray: 1.7 9; stroke-dashoffset: 1.7; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8%, 53% { opacity: 1; stroke-dasharray: 1.7 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; stroke-dasharray: 1.7 9; stroke-dashoffset: 1.7; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; stroke-dasharray: 1.7 9; stroke-dashoffset: 1.7; }
}
@keyframes la-view-playful-sea {
  0% { opacity: 0; stroke-dasharray: 5.1 9; stroke-dashoffset: 5.1; transform: translate(-1.5px, 0px); animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; stroke-dasharray: 5.1 9; stroke-dashoffset: 5.1; transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 54% { opacity: 1; stroke-dasharray: 5.1 9; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { opacity: 1; stroke-dasharray: 5.1 9; stroke-dashoffset: -5.1; transform: translate(1.5px, 0px); animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; stroke-dasharray: 5.1 9; stroke-dashoffset: -5.1; transform: translate(1.5px, 0px); }
}
@keyframes la-view-playful-half {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scaleY(1.1); animation-timing-function: linear; }
  7.48% { opacity: 1; transform: scaleY(.73); animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; transform: scaleY(.73); animation-timing-function: steps(1, end); }
  85% { opacity: 1; transform: scaleY(.73); animation-timing-function: linear; }
  87.98% { opacity: 1; transform: scaleY(1.1); animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; transform: scaleY(1.1); }
}
@keyframes la-view-playful-near {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: scaleY(1.3); animation-timing-function: linear; }
  10.48% { opacity: 1; transform: scaleY(.44); animation-timing-function: steps(1, end); }
  10.5% { opacity: 0; transform: scaleY(.44); animation-timing-function: steps(1, end); }
  81% { opacity: 1; transform: scaleY(.44); animation-timing-function: linear; }
  84.98% { opacity: 1; transform: scaleY(1.3); animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: scaleY(1.3); }
}
@keyframes la-view-playful-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.5% { opacity: 1; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; }
}
@keyframes la-view-playful-wide {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: scaleY(1.1); animation-timing-function: linear; }
  4.98% { opacity: 1; transform: scaleY(.88); animation-timing-function: steps(1, end); }
  5% { opacity: 0; transform: scaleY(.88); animation-timing-function: steps(1, end); }
  88% { opacity: 1; transform: scaleY(.88); animation-timing-function: linear; }
  90.98% { opacity: 1; transform: scaleY(1.1); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: scaleY(1.1); }
}
@media (prefers-reduced-motion: reduce) { .la-view-playful .la-view-playful__fx-wide, .la-view-playful .la-view-playful__lids, .la-view-playful .la-view-playful__eye, .la-view-playful .la-view-playful__pupil, .la-view-playful .la-view-playful__fx-dawn, .la-view-playful .la-view-playful__fx-dawn-sun, .la-view-playful .la-view-playful__fx-dawn-rays, .la-view-playful .la-view-playful__fx-dawn-sea, .la-view-playful .la-view-playful__fx-half, .la-view-playful .la-view-playful__fx-near, .la-view-playful .la-view-playful__fx-shut { animation: none !important; } }
`

export function ViewPlayfulIcon({ size = 24, animate, className, ...props }: ViewPlayfulIconProps) {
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
      className={`la-view-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-view-playful-sky-${uid}`}>
          <path d="M0 0h24v14.6H0z" />
        </clipPath>
      </defs>
      <path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
      <path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" />
      <g className="la-view-playful__fx-dawn">
        <g clipPath={`url(#la-view-playful-sky-${uid})`}>
          <circle className="la-view-playful__fx-dawn-sun" cx="12" cy="14.6" r="3.7" fill="currentColor" stroke="none" />
        </g>
        <path className="la-view-playful__fx-dawn-rays" strokeWidth={1.8} d="M12 9L12 7.4M15.96 10.64L17.09 9.51M8.04 10.64L6.91 9.51" />
        <path className="la-view-playful__fx-dawn-sea" strokeWidth={1.8} d="M9.5 17.6h5" />
      </g>
      <g className="la-view-playful__eye">
        <circle className="la-view-playful__pupil" cx="12" cy="12" r="1" />
        <path className="la-view-playful__lids" d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
        <path className="la-view-playful__fx-wide" d="M18.94 12.26C19.02 12.1 19.02 11.9 18.94 11.74C17.79 9.4 15.05 8 12 8C8.95 8 6.21 9.4 5.06 11.74C4.98 11.9 4.98 12.1 5.06 12.26C6.21 14.6 8.95 16 12 16C15.05 16 17.79 14.6 18.94 12.26Z" />
        <path className="la-view-playful__fx-half" d="M18.94 12.2C19.02 12.07 19.02 11.93 18.94 11.8C17.79 10.11 15.05 9 12 9C8.95 9 6.21 10.11 5.06 11.8C4.98 11.93 4.98 12.07 5.06 12.2C6.21 13.89 8.95 15 12 15C15.05 15 17.79 13.89 18.94 12.2Z" />
        <path className="la-view-playful__fx-near" d="M18.94 12.08C19.02 12.03 19.02 11.97 18.94 11.92C17.79 11.21 15.05 10.75 12 10.75C8.95 10.75 6.21 11.21 5.06 11.92C4.98 11.97 4.98 12.03 5.06 12.08C6.21 12.79 8.95 13.25 12 13.25C15.05 13.25 17.79 12.79 18.94 12.08Z" />
        <path className="la-view-playful__fx-shut" d="M5.1 12h13.8" />
      </g>
    </svg>
  )
}

export default ViewPlayfulIcon
