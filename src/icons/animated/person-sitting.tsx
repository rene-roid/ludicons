import { type SVGProps } from 'react'

export interface PersonSittingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Takes a seat: the figure leans forward, gets up out of the chair onto its feet, and then sits down again, and the chair gives under it.
// Lucide draws it as one line, so while it moves shin, thigh and trunk are stand-ins turning at the joints, with the foot planted.
const css = `
.la-person-sitting .la-person-sitting__fx-body { opacity: 0; }
.la-person-sitting .la-person-sitting__shin { transform-box: view-box; transform-origin: 17px 21px; }
.la-person-sitting .la-person-sitting__thigh { transform-box: view-box; transform-origin: 17px 15px; }
.la-person-sitting .la-person-sitting__trunk { transform-box: view-box; transform-origin: 10.861px 13.164px; }
.la-person-sitting:hover .la-person-sitting__all, .la-person-sitting.la-on .la-person-sitting__all { animation: la-person-sitting-all 1s both; }
.la-person-sitting:hover .la-person-sitting__figure, .la-person-sitting.la-on .la-person-sitting__figure { animation: la-person-sitting-figure 1s both; }
.la-person-sitting:hover .la-person-sitting__fx-body, .la-person-sitting.la-on .la-person-sitting__fx-body { animation: la-person-sitting-body 1s both; }
.la-person-sitting:hover .la-person-sitting__shin, .la-person-sitting.la-on .la-person-sitting__shin { animation: la-person-sitting-shin 1s both; }
.la-person-sitting:hover .la-person-sitting__thigh, .la-person-sitting.la-on .la-person-sitting__thigh { animation: la-person-sitting-thigh 1s both; }
.la-person-sitting:hover .la-person-sitting__trunk, .la-person-sitting.la-on .la-person-sitting__trunk { animation: la-person-sitting-trunk 1s both; }
@keyframes la-person-sitting-all {
  0%, 68% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-person-sitting-figure {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 1; }
}
@keyframes la-person-sitting-body {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-person-sitting-shin {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 48% { transform: rotate(24.4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { transform: none; }
}
@keyframes la-person-sitting-thigh {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 48% { transform: rotate(.6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { transform: none; }
}
@keyframes la-person-sitting-trunk {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 48% { transform: rotate(-11.6deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  60% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-sitting .la-person-sitting__all, .la-person-sitting .la-person-sitting__figure, .la-person-sitting .la-person-sitting__fx-body, .la-person-sitting .la-person-sitting__shin, .la-person-sitting .la-person-sitting__thigh, .la-person-sitting .la-person-sitting__trunk { animation: none !important; } }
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
      <g className="la-person-sitting__all">
        <path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9" />
        <g className="la-person-sitting__figure">
          <path d="M17 21v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8" />
          <circle cx="10" cy="4" r="1" fill="currentColor" />
        </g>
        <g className="la-person-sitting__fx-body">
          <g className="la-person-sitting__shin">
            <path className="la-person-sitting__fx-body-s" d="M17 21v-6" />
            <g className="la-person-sitting__thigh">
              <path className="la-person-sitting__fx-body-s" d="M17 15a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836" />
              <g className="la-person-sitting__trunk">
                <path className="la-person-sitting__fx-body-s" d="M10.861 13.164 10 8" />
                <circle className="la-person-sitting__fx-body-s" cx="10" cy="4" r="1" fill="currentColor" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonSittingIcon
