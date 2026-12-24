import { type SVGProps, useId } from 'react'

export interface VenusPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jumps for joy: a face wakes up in the ring and the cross is its body and feet. It crouches down on them and leaps
// off the ground, twice, beaming with joy each time (base of the gender signs, as mars: ring = head, mark = limbs).
const css = `
.la-venus-playful .la-venus-playful__fx-face { opacity: 0; }
.la-venus-playful .la-venus-playful__fx-face-happy { opacity: 0; }
.la-venus-playful:hover .la-venus-playful__body, .la-venus-playful.la-on .la-venus-playful__body { animation: la-venus-playful-crouch 1.15s both; }
.la-venus-playful:hover .la-venus-playful__feet, .la-venus-playful.la-on .la-venus-playful__feet { animation: la-venus-playful-leap 1.15s both; }
.la-venus-playful:hover .la-venus-playful__fx-face, .la-venus-playful.la-on .la-venus-playful__fx-face { animation: la-venus-playful-face-show 1.15s both; }
.la-venus-playful:hover .la-venus-playful__fx-face-open, .la-venus-playful.la-on .la-venus-playful__fx-face-open { animation: la-venus-playful-look 1.15s both; }
.la-venus-playful:hover .la-venus-playful__fx-face-happy, .la-venus-playful.la-on .la-venus-playful__fx-face-happy { animation: la-venus-playful-beam 1.15s both; }
@keyframes la-venus-playful-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -1.6px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-playful-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(0px, 0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(0px, 0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -3px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-playful-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-venus-playful-look {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.39% { opacity: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; animation-timing-function: steps(1, end); }
  43.48% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-venus-playful-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  34.78% { opacity: 0; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-venus-playful .la-venus-playful__body, .la-venus-playful .la-venus-playful__feet, .la-venus-playful .la-venus-playful__fx-face, .la-venus-playful .la-venus-playful__fx-face-open, .la-venus-playful .la-venus-playful__fx-face-happy { animation: none !important; } }
`

export function VenusPlayfulIcon({ size = 24, animate, className, ...props }: VenusPlayfulIconProps) {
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
      className={`la-venus-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-venus-playful-cut-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <circle className="la-venus-playful__body" cx="12" cy="9" r="6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-venus-playful-cut-${uid})`}>
        <g className="la-venus-playful__feet">
          <path d="M12 15v7" />
          <path d="M9 19h6" />
        </g>
      </g>
      <g className="la-venus-playful__body">
        <circle cx="12" cy="9" r="6" />
        <g className="la-venus-playful__fx-face">
          <path className="la-venus-playful__fx-face-open" d="M10 8h.01M14 8h.01" />
          <path className="la-venus-playful__fx-face-happy" strokeWidth={1.6} d="M8.6 8.4q1-2 2 0M13.4 8.4q1-2 2 0" />
          <path className="la-venus-playful__fx-face-smile" strokeWidth={1.6} d="M9.7 10.7q2.3 2.4 4.6 0" />
        </g>
      </g>
    </svg>
  )
}

export default VenusPlayfulIcon
