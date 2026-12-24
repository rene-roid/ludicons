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
.la-view-playful:hover .la-view-playful__lids, .la-view-playful.la-on .la-view-playful__lids { animation: la-view-playful-blink 1.25s both; }
.la-view-playful:hover .la-view-playful__eye, .la-view-playful.la-on .la-view-playful__eye { animation: la-view-playful-sink 1.25s both; }
.la-view-playful:hover .la-view-playful__pupil, .la-view-playful.la-on .la-view-playful__pupil { animation: la-view-playful-pupil-hide 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn, .la-view-playful.la-on .la-view-playful__fx-dawn { animation: la-view-playful-dawn-show 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-sun, .la-view-playful.la-on .la-view-playful__fx-dawn-sun { animation: la-view-playful-rise 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-rays, .la-view-playful.la-on .la-view-playful__fx-dawn-rays { animation: la-view-playful-rays 1.25s both; }
.la-view-playful:hover .la-view-playful__fx-dawn-sea, .la-view-playful.la-on .la-view-playful__fx-dawn-sea { animation: la-view-playful-sea 1.25s both; }
@keyframes la-view-playful-blink {
  0% { d: path("M18.94 12.33C19.02 12.12 19.02 11.88 18.94 11.67C17.79 8.85 15.05 7 12 7C8.95 7 6.21 8.85 5.06 11.67C4.98 11.88 4.98 12.12 5.06 12.33C6.21 15.15 8.95 17 12 17C15.05 17 17.79 15.15 18.94 12.33"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { d: path("M18.94 12C19.02 12 19.02 12 18.94 12C17.79 12 15.05 12 12 12C8.95 12 6.21 12 5.06 12C4.98 12 4.98 12 5.06 12C6.21 12 8.95 12 12 12C15.05 12 17.79 12 18.94 12"); animation-timing-function: linear; }
  80.8% { d: path("M18.94 12C19.02 12 19.02 12 18.94 12C17.79 12 15.05 12 12 12C8.95 12 6.21 12 5.06 12C4.98 12 4.98 12 5.06 12C6.21 12 8.95 12 12 12C15.05 12 17.79 12 18.94 12"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { d: path("M18.94 12.33C19.02 12.12 19.02 11.88 18.94 11.67C17.79 8.85 15.05 7 12 7C8.95 7 6.21 8.85 5.06 11.67C4.98 11.88 4.98 12.12 5.06 12.33C6.21 15.15 8.95 17 12 17C15.05 17 17.79 15.15 18.94 12.33"); }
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
@media (prefers-reduced-motion: reduce) { .la-view-playful .la-view-playful__lids, .la-view-playful .la-view-playful__eye, .la-view-playful .la-view-playful__pupil, .la-view-playful .la-view-playful__fx-dawn, .la-view-playful .la-view-playful__fx-dawn-sun, .la-view-playful .la-view-playful__fx-dawn-rays, .la-view-playful .la-view-playful__fx-dawn-sea { animation: none !important; } }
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
      </g>
    </svg>
  )
}

export default ViewPlayfulIcon
