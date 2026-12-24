import { type SVGProps, useId } from 'react'

export interface VenusAndMarsPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Better together: a face wakes up in the ring, with the arrow for an arm and the cross for feet. It leaps off the
// ground and punches the air at once, as venus and mars do, and on the second leap a heart pops up beside it (base
// of the gender signs: ring = head, mark = limbs).
const css = `
.la-venus-and-mars-playful .la-venus-and-mars-playful__fx-face { opacity: 0; }
.la-venus-and-mars-playful .la-venus-and-mars-playful__fx-face-happy { opacity: 0; }
.la-venus-and-mars-playful .la-venus-and-mars-playful__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 5px 7.6px; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__body, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__body { animation: la-venus-and-mars-playful-crouch 1.15s both; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__arm, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__arm { animation: la-venus-and-mars-playful-pump 1.15s both; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__feet, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__feet { animation: la-venus-and-mars-playful-leap 1.15s both; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__fx-face, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__fx-face { animation: la-venus-and-mars-playful-face-show 1.15s both; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__fx-face-open, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__fx-face-open { animation: la-venus-and-mars-playful-look 1.15s both; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__fx-face-happy, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__fx-face-happy { animation: la-venus-and-mars-playful-beam 1.15s both; }
.la-venus-and-mars-playful:hover .la-venus-and-mars-playful__fx-heart, .la-venus-and-mars-playful.la-on .la-venus-and-mars-playful__fx-heart { animation: la-venus-and-mars-playful-heart 1.15s both; }
@keyframes la-venus-and-mars-playful-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-0.5px, 1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.3px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-0.5px, 1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.3px, -1px); animation-timing-function: linear; }
  73.91% { transform: translate(0.3px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-and-mars-playful-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(-3.1px, 3.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(-3.1px, 3.1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0.8px, -0.8px); animation-timing-function: linear; }
  73.91% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-and-mars-playful-leap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.91% { transform: translate(0px, 0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.22% { transform: translate(0px, -2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.26% { transform: translate(0px, 0.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: translate(0px, -2.4px); animation-timing-function: linear; }
  73.91% { transform: translate(0px, -2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.57%, 100% { transform: none; }
}
@keyframes la-venus-and-mars-playful-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.09% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 0; }
}
@keyframes la-venus-and-mars-playful-look {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.39% { opacity: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; animation-timing-function: steps(1, end); }
  43.48% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 1; }
}
@keyframes la-venus-and-mars-playful-beam {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; animation-timing-function: steps(1, end); }
  34.78% { opacity: 0; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39%, 100% { opacity: 0; }
}
@keyframes la-venus-and-mars-playful-heart {
  0% { opacity: 0; transform: translate(2px, 3px) scale(0.2); animation-timing-function: steps(1, end); }
  41.74% { opacity: 1; transform: translate(2px, 3px) scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.91% { opacity: 1; transform: none; animation-timing-function: linear; }
  72.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.74% { opacity: 1; transform: translate(2px, 3px) scale(0.2); animation-timing-function: steps(1, end); }
  81.83%, 100% { opacity: 0; transform: translate(2px, 3px) scale(0.2); }
}
@media (prefers-reduced-motion: reduce) { .la-venus-and-mars-playful .la-venus-and-mars-playful__body, .la-venus-and-mars-playful .la-venus-and-mars-playful__arm, .la-venus-and-mars-playful .la-venus-and-mars-playful__feet, .la-venus-and-mars-playful .la-venus-and-mars-playful__fx-face, .la-venus-and-mars-playful .la-venus-and-mars-playful__fx-face-open, .la-venus-and-mars-playful .la-venus-and-mars-playful__fx-face-happy, .la-venus-and-mars-playful .la-venus-and-mars-playful__fx-heart { animation: none !important; } }
`

export function VenusAndMarsPlayfulIcon({ size = 24, animate, className, ...props }: VenusAndMarsPlayfulIconProps) {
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
      className={`la-venus-and-mars-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-venus-and-mars-playful-cut-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <circle className="la-venus-and-mars-playful__body" cx="12" cy="11" r="5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-venus-and-mars-playful-cut-${uid})`}>
        <g className="la-venus-and-mars-playful__arm">
          <path d="M17 2h4v4" />
          <path d="m21 2-5.46 5.46" />
        </g>
        <g className="la-venus-and-mars-playful__feet">
          <path d="M10 20h4" />
          <path d="M12 16v6" />
        </g>
      </g>
      <g className="la-venus-and-mars-playful__body">
        <circle cx="12" cy="11" r="5" />
        <g className="la-venus-and-mars-playful__fx-face">
          <path className="la-venus-and-mars-playful__fx-face-open" d="M10.36 10h.01M13.64 10h.01" />
          <path className="la-venus-and-mars-playful__fx-face-happy" strokeWidth={1.6} d="M9.21 10.4q0.82-2 1.64 0M13.15 10.4q0.82-2 1.64 0" />
          <path className="la-venus-and-mars-playful__fx-face-smile" strokeWidth={1.6} d="M10.11 12.39q1.89 1.97 3.77 0" />
        </g>
      </g>
      <path className="la-venus-and-mars-playful__fx-heart" fill="currentColor" stroke="none" d="M4.6 7.8C2.4 6.2 1 4.9 1 3.2A1.95 1.95 0 0 1 4.6 2.1 1.95 1.95 0 0 1 8.2 3.2C8.2 4.9 6.8 6.2 4.6 7.8z" />
    </svg>
  )
}

export default VenusAndMarsPlayfulIcon
