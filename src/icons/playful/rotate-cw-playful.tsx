import type { SVGProps } from 'react'

export interface RotateCwPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turn that frown upside down: a sad face looks out of the ring; the arrow winds back, races once round and takes
// the mouth half a turn with it, and the face is all smiles. It beams for a moment and is gone.
const css = `
.la-rotate-cw-playful .la-rotate-cw-playful__fx-eyes, .la-rotate-cw-playful .la-rotate-cw-playful__fx-glad, .la-rotate-cw-playful .la-rotate-cw-playful__fx-mouth { opacity: 0; }
.la-rotate-cw-playful .la-rotate-cw-playful__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-playful .la-rotate-cw-playful__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-cw-playful .la-rotate-cw-playful__fx-mouth { transform-box: view-box; transform-origin: 11.6px 15.1px; }
.la-rotate-cw-playful:hover .la-rotate-cw-playful__fit, .la-rotate-cw-playful.la-on .la-rotate-cw-playful__fit { animation: la-rotate-cw-playful-fit 1.2s both; }
.la-rotate-cw-playful:hover .la-rotate-cw-playful__spin, .la-rotate-cw-playful.la-on .la-rotate-cw-playful__spin { animation: la-rotate-cw-playful-spin 1.2s both; }
.la-rotate-cw-playful:hover .la-rotate-cw-playful__fx-eyes, .la-rotate-cw-playful.la-on .la-rotate-cw-playful__fx-eyes { animation: la-rotate-cw-playful-eyes 1.2s both; }
.la-rotate-cw-playful:hover .la-rotate-cw-playful__fx-glad, .la-rotate-cw-playful.la-on .la-rotate-cw-playful__fx-glad { animation: la-rotate-cw-playful-glad 1.2s both; }
.la-rotate-cw-playful:hover .la-rotate-cw-playful__fx-mouth, .la-rotate-cw-playful.la-on .la-rotate-cw-playful__fx-mouth { animation: la-rotate-cw-playful-mouth 1.2s both; }
@keyframes la-rotate-cw-playful-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 53.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@keyframes la-rotate-cw-playful-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(-35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.33%, 100% { transform: none; }
}
@keyframes la-rotate-cw-playful-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.83%, 53.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  53.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-cw-playful-glad {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-rotate-cw-playful-mouth {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  18.33% { opacity: 1; transform: rotate(-20deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17%, 90.83% { opacity: 1; transform: rotate(180deg); animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-cw-playful .la-rotate-cw-playful__fit, .la-rotate-cw-playful .la-rotate-cw-playful__spin, .la-rotate-cw-playful .la-rotate-cw-playful__fx-eyes, .la-rotate-cw-playful .la-rotate-cw-playful__fx-glad, .la-rotate-cw-playful .la-rotate-cw-playful__fx-mouth { animation: none !important; } }
`

export function RotateCwPlayfulIcon({ size = 24, animate, className, ...props }: RotateCwPlayfulIconProps) {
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
      className={`la-rotate-cw-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-cw-playful__fit">
        <g className="la-rotate-cw-playful__spin">
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
        </g>
      </g>
      <path className="la-rotate-cw-playful__fx-eyes" strokeWidth={2.6} d="M9 10.5v.4M14.2 10.5v.4" />
      <path className="la-rotate-cw-playful__fx-glad" d="M7.8 11.6a1.3 1.3 0 0 1 2.4 0M13 11.6a1.3 1.3 0 0 1 2.4 0" />
      <path className="la-rotate-cw-playful__fx-mouth" d="M8.5 16.2a3.7 3.7 0 0 1 6.2 0" />
    </svg>
  )
}

export default RotateCwPlayfulIcon
