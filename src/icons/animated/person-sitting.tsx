import type { SVGProps } from 'react'

export interface PersonSittingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The seat reclines: the back goes down with the person in it and the legs come up, they lie back for a moment, and it is brought upright again.
// Back, body and lower legs are copies that turn on the seat's own rounded corners, so the lines never come apart.
const css = `
.la-person-sitting .la-person-sitting__fx-parts { opacity: 0; }
.la-person-sitting .la-person-sitting__back { transform-box: view-box; transform-origin: 10.04px 15px; }
.la-person-sitting .la-person-sitting__torso { transform-box: view-box; transform-origin: 11.85px 13px; }
.la-person-sitting .la-person-sitting__shin { transform-box: view-box; transform-origin: 16px 15px; }
.la-person-sitting:hover .la-person-sitting__upright, .la-person-sitting.la-on .la-person-sitting__upright { animation: la-person-sitting-upright 1s both; }
.la-person-sitting:hover .la-person-sitting__fx-parts, .la-person-sitting.la-on .la-person-sitting__fx-parts { animation: la-person-sitting-fx-parts 1s both; }
.la-person-sitting:hover .la-person-sitting__back, .la-person-sitting.la-on .la-person-sitting__back { animation: la-person-sitting-back 1s both; }
.la-person-sitting:hover .la-person-sitting__torso, .la-person-sitting.la-on .la-person-sitting__torso { animation: la-person-sitting-torso 1s both; }
.la-person-sitting:hover .la-person-sitting__shin, .la-person-sitting.la-on .la-person-sitting__shin { animation: la-person-sitting-shin 1s both; }
@keyframes la-person-sitting-upright {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-person-sitting-fx-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-person-sitting-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  36%, 54% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-person-sitting-torso {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  36%, 54% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-person-sitting-shin {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  36%, 54% { transform: rotate(-52deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-sitting .la-person-sitting__upright, .la-person-sitting .la-person-sitting__fx-parts, .la-person-sitting .la-person-sitting__back, .la-person-sitting .la-person-sitting__torso, .la-person-sitting .la-person-sitting__shin { animation: none !important; } }
`

export function PersonSittingIcon({ size = 24, animate, className, ...props }: PersonSittingIconProps) {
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
      className={`la-person-sitting${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-sitting__upright">
        <path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9" />
        <path d="M17 21v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8" />
        <circle cx="10" cy="4" r="1" fill="currentColor" />
      </g>
      <g className="la-person-sitting__fx-parts">
        <path className="la-person-sitting__fx-parts-s" d="M13 18h-2.959M16 14h-4.153" />
        <path className="la-person-sitting__fx-parts-s la-person-sitting__back" d="M10.041 18a3 3 0 0 1-2.959-2.507L6 9" />
        <g className="la-person-sitting__torso">
          <path className="la-person-sitting__fx-parts-s" d="M11.847 14a1 1 0 0 1-.986-.836L10 8" />
          <circle className="la-person-sitting__fx-parts-s" cx="10" cy="4" r="1" fill="currentColor" />
        </g>
        <path className="la-person-sitting__fx-parts-s la-person-sitting__shin" d="M17 21v-6a1 1 0 0 0-1-1" />
      </g>
    </svg>
  )
}

export default PersonSittingIcon
