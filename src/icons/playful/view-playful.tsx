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
.la-view-playful:hover .la-view-playful__lids, .la-view-playful.la-on .la-view-playful__lids { animation: la-view-playful-blink 1.25s both; }
.la-view-playful:hover .la-view-playful__eye, .la-view-playful.la-on .la-view-playful__eye { animation: la-view-playful-sink 1.25s both; }
.la-view-playful:hover .la-view-playful__pupil, .la-view-playful.la-on .la-view-playful__pupil { animation: la-view-playful-pupil-hide 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn, .la-view-playful.la-on .la-view-playful__fx-dawn { animation: la-view-playful-dawn-show 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-sun, .la-view-playful.la-on .la-view-playful__fx-dawn-sun { animation: la-view-playful-rise 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-rays, .la-view-playful.la-on .la-view-playful__fx-dawn-rays { animation: la-view-playful-rays 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-sea, .la-view-playful.la-on .la-view-playful__fx-dawn-sea { animation: la-view-playful-sea 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-half, .la-view-playful.la-on .la-view-playful__fx-half { animation: la-view-playful-half 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-near, .la-view-playful.la-on .la-view-playful__fx-near { animation: la-view-playful-near 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-shut, .la-view-playful.la-on .la-view-playful__fx-shut { animation: la-view-playful-shut 1.25s both; }
@keyframes la-view-playful-blink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.8% { opacity: 0; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 1; }
}
@keyframes la-view-playful-sink {
  0% { transform: none; animation-timing-function: linear; }
  15.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.6% { transform: translate(0px, 2.6px); animation-timing-function: linear; }
  70.4% { transform: translate(0px, 2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.8%, 100% { transform: none; }
}
@keyframes la-view-playful-pupil-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-view-playful-dawn-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.2% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-view-playful-rise {
  0% { transform: translate(0px, 5.5px); animation-timing-function: linear; }
  23.2% { transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  60.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72%, 100% { transform: translate(0px, 5.5px); }
}
@keyframes la-view-playful-rays {
  0% { opacity: 0; transform: scale(0.8); animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; transform: scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  59.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.8% { opacity: 1; transform: scale(0.8); animation-timing-function: steps(1, end); }
  64.88%, 100% { opacity: 0; transform: scale(0.8); }
}
@keyframes la-view-playful-sea {
  0% { opacity: 0; transform: translate(-1.5px, 0px); animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: translate(1.5px, 0px); animation-timing-function: steps(1, end); }
  64.08%, 100% { opacity: 0; transform: translate(1.5px, 0px); }
}
@keyframes la-view-playful-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; animation-timing-function: steps(1, end); }
  88% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-view-playful-near {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.8% { opacity: 1; animation-timing-function: steps(1, end); }
  12.8% { opacity: 0; animation-timing-function: steps(1, end); }
  84% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-view-playful-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.8% { opacity: 1; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-view-playful .la-view-playful__lids, .la-view-playful .la-view-playful__eye, .la-view-playful .la-view-playful__pupil, .la-view-playful .la-view-playful__fx-dawn, .la-view-playful .la-view-playful__fx-dawn-sun, .la-view-playful .la-view-playful__fx-dawn-rays, .la-view-playful .la-view-playful__fx-dawn-sea, .la-view-playful .la-view-playful__fx-half, .la-view-playful .la-view-playful__fx-near, .la-view-playful .la-view-playful__fx-shut { animation: none !important; } }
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
        <path className="la-view-playful__fx-half" d="M18.94 12.2C19.02 12.07 19.02 11.93 18.94 11.8C17.79 10.11 15.05 9 12 9C8.95 9 6.21 10.11 5.06 11.8C4.98 11.93 4.98 12.07 5.06 12.2C6.21 13.89 8.95 15 12 15C15.05 15 17.79 13.89 18.94 12.2Z" />
        <path className="la-view-playful__fx-near" d="M18.94 12.08C19.02 12.03 19.02 11.97 18.94 11.92C17.79 11.21 15.05 10.75 12 10.75C8.95 10.75 6.21 11.21 5.06 11.92C4.98 11.97 4.98 12.03 5.06 12.08C6.21 12.79 8.95 13.25 12 13.25C15.05 13.25 17.79 12.79 18.94 12.08Z" />
        <path className="la-view-playful__fx-shut" d="M5.1 12h13.8" />
      </g>
    </svg>
  )
}

export default ViewPlayfulIcon
