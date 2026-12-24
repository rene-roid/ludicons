import { type SVGProps, useId } from 'react'

export interface VenusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jumps for joy: a face wakes up in the ring and the cross is its body and feet. It crouches down on them and leaps
// off the ground, twice, beaming with joy each time (base of the gender signs, as mars: ring = head, mark = limbs).
const css = `
.la-venus .la-venus__fx-face { opacity: 0; }
.la-venus .la-venus__fx-face-happy { opacity: 0; }
.la-venus:hover .la-venus__body, .la-venus.la-on .la-venus__body { animation: la-venus-crouch 1.15s both; }
.la-venus:hover .la-venus__feet, .la-venus.la-on .la-venus__feet { animation: la-venus-leap 1.15s both; }
.la-venus:hover .la-venus__fx-face, .la-venus.la-on .la-venus__fx-face { animation: la-venus-face-show 1.15s both; }
.la-venus:hover .la-venus__fx-face-open, .la-venus.la-on .la-venus__fx-face-open { animation: la-venus-look 1.15s both; }
.la-venus:hover .la-venus__fx-face-happy, .la-venus.la-on .la-venus__fx-face-happy { animation: la-venus-beam 1.15s both; }
@keyframes la-venus-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -1.6px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(0px, 0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(0px, 0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -3px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-venus-look {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.39% { opacity: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; animation-timing-function: steps(1, end); }
  43.48% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-venus-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  34.78% { opacity: 0; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-venus .la-venus__body, .la-venus .la-venus__feet, .la-venus .la-venus__fx-face, .la-venus .la-venus__fx-face-open, .la-venus .la-venus__fx-face-happy { animation: none !important; } }
`

export function VenusIcon({ size = 24, animate, className, ...props }: VenusIconProps) {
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
      className={`la-venus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-venus-cut-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <circle className="la-venus__body" cx="12" cy="9" r="6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-venus-cut-${uid})`}>
        <g className="la-venus__feet">
          <path d="M12 15v7" />
          <path d="M9 19h6" />
        </g>
      </g>
      <g className="la-venus__body">
        <circle cx="12" cy="9" r="6" />
        <g className="la-venus__fx-face">
          <path className="la-venus__fx-face-open" d="M10 8h.01M14 8h.01" />
          <path className="la-venus__fx-face-happy" strokeWidth={1.6} d="M8.6 8.4q1-2 2 0M13.4 8.4q1-2 2 0" />
          <path className="la-venus__fx-face-smile" strokeWidth={1.6} d="M9.7 10.7q2.3 2.4 4.6 0" />
        </g>
      </g>
    </svg>
  )
}

export default VenusIcon
