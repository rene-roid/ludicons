import { type SVGProps, useId } from 'react'

export interface MarsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fist pump: a face wakes up in the ring, the arrow is its arm. It crouches with the arm pulled in and punches it up
// at the sky, twice, beaming with joy each time (base of the gender signs: ring = head, mark = limbs).
const css = `
.la-mars .la-mars__fx-face { opacity: 0; }
.la-mars .la-mars__fx-face-happy { opacity: 0; }
.la-mars:hover .la-mars__body, .la-mars.la-on .la-mars__body { animation: la-mars-crouch 1.15s both; }
.la-mars:hover .la-mars__arm, .la-mars.la-on .la-mars__arm { animation: la-mars-pump 1.15s both; }
.la-mars:hover .la-mars__fx-face, .la-mars.la-on .la-mars__fx-face { animation: la-mars-face-show 1.15s both; }
.la-mars:hover .la-mars__fx-face-open, .la-mars.la-on .la-mars__fx-face-open { animation: la-mars-look 1.15s both; }
.la-mars:hover .la-mars__fx-face-happy, .la-mars.la-on .la-mars__fx-face-happy { animation: la-mars-beam 1.15s both; }
@keyframes la-mars-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.5px, -0.5px); animation-timing-function: linear; }
  73.91% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-mars-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-3.1px, 3.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-3.1px, 3.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.8px, -0.8px); animation-timing-function: linear; }
  73.91% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-mars-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-mars-look {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.39% { opacity: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; animation-timing-function: steps(1, end); }
  43.48% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-mars-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  34.78% { opacity: 0; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mars .la-mars__body, .la-mars .la-mars__arm, .la-mars .la-mars__fx-face, .la-mars .la-mars__fx-face-open, .la-mars .la-mars__fx-face-happy { animation: none !important; } }
`

export function MarsIcon({ size = 24, animate, className, ...props }: MarsIconProps) {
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
      className={`la-mars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mars-cut-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <circle className="la-mars__body" cx="10" cy="14" r="6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-mars-cut-${uid})`}>
        <g className="la-mars__arm">
          <path d="M16 3h5v5" />
          <path d="m21 3-6.75 6.75" />
        </g>
      </g>
      <g className="la-mars__body">
        <circle cx="10" cy="14" r="6" />
        <g className="la-mars__fx-face">
          <path className="la-mars__fx-face-open" d="M8 13h.01M12 13h.01" />
          <path className="la-mars__fx-face-happy" strokeWidth={1.6} d="M6.6 13.4q1-2 2 0M11.4 13.4q1-2 2 0" />
          <path className="la-mars__fx-face-smile" strokeWidth={1.6} d="M7.7 15.7q2.3 2.4 4.6 0" />
        </g>
      </g>
    </svg>
  )
}

export default MarsIcon
