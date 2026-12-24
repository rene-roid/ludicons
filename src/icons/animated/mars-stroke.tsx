import { type SVGProps, useId } from 'react'

export interface MarsStrokeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fist pump: a face wakes up in the ring, the arrow is its arm. It crouches with the arm pulled in and punches it up
// at the sky, twice, beaming; the stroke is a bangle on the arm that lags behind each punch and then shoots up it
// (shared with mars).
const css = `
.la-mars-stroke .la-mars-stroke__fx-face { opacity: 0; }
.la-mars-stroke .la-mars-stroke__fx-face-happy { opacity: 0; }
.la-mars-stroke:hover .la-mars-stroke__body, .la-mars-stroke.la-on .la-mars-stroke__body { animation: la-mars-stroke-crouch 1.15s both; }
.la-mars-stroke:hover .la-mars-stroke__arm, .la-mars-stroke.la-on .la-mars-stroke__arm { animation: la-mars-stroke-pump 1.15s both; }
.la-mars-stroke:hover .la-mars-stroke__bar, .la-mars-stroke.la-on .la-mars-stroke__bar { animation: la-mars-stroke-lag 1.15s both; }
.la-mars-stroke:hover .la-mars-stroke__fx-face, .la-mars-stroke.la-on .la-mars-stroke__fx-face { animation: la-mars-stroke-face-show 1.15s both; }
.la-mars-stroke:hover .la-mars-stroke__fx-face-open, .la-mars-stroke.la-on .la-mars-stroke__fx-face-open { animation: la-mars-stroke-look 1.15s both; }
.la-mars-stroke:hover .la-mars-stroke__fx-face-happy, .la-mars-stroke.la-on .la-mars-stroke__fx-face-happy { animation: la-mars-stroke-beam 1.15s both; }
@keyframes la-mars-stroke-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.5px, -0.5px); animation-timing-function: linear; }
  73.91% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-mars-stroke-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.8px, -0.8px); animation-timing-function: linear; }
  73.91% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-mars-stroke-lag {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-1px, 1px); animation-timing-function: linear; }
  17.39% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.83% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-1px, 1px); animation-timing-function: linear; }
  41.74% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17% { transform: translate(1px, -1px); animation-timing-function: linear; }
  73.91% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-mars-stroke-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-mars-stroke-look {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.39% { opacity: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; animation-timing-function: steps(1, end); }
  43.48% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-mars-stroke-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  34.78% { opacity: 0; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mars-stroke .la-mars-stroke__body, .la-mars-stroke .la-mars-stroke__arm, .la-mars-stroke .la-mars-stroke__bar, .la-mars-stroke .la-mars-stroke__fx-face, .la-mars-stroke .la-mars-stroke__fx-face-open, .la-mars-stroke .la-mars-stroke__fx-face-happy { animation: none !important; } }
`

export function MarsStrokeIcon({ size = 24, animate, className, ...props }: MarsStrokeIconProps) {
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
      className={`la-mars-stroke${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mars-stroke-cut-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <circle className="la-mars-stroke__body" cx="9" cy="15" r="6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-mars-stroke-cut-${uid})`}>
        <g className="la-mars-stroke__arm">
          <path d="M17 3h4v4" />
          <path d="m21 3-7.75 7.75" />
        </g>
        <path className="la-mars-stroke__bar" d="m14 6 4 4" />
      </g>
      <g className="la-mars-stroke__body">
        <circle cx="9" cy="15" r="6" />
        <g className="la-mars-stroke__fx-face">
          <path className="la-mars-stroke__fx-face-open" d="M7 14h.01M11 14h.01" />
          <path className="la-mars-stroke__fx-face-happy" strokeWidth={1.6} d="M5.6 14.4q1-2 2 0M10.4 14.4q1-2 2 0" />
          <path className="la-mars-stroke__fx-face-smile" strokeWidth={1.6} d="M6.7 16.7q2.3 2.4 4.6 0" />
        </g>
      </g>
    </svg>
  )
}

export default MarsStrokeIcon
