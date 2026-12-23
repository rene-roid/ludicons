import { type SVGProps, useId } from 'react'

export interface StepForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One frame at a time: the bar taps the triangle on its flat side, tick, tick, tick, and every tap moves it one small
// notch on and fills it by another third, until it is solid. Then the fill runs out through the tip and they ease
// back.
const css = `
.la-step-forward .la-step-forward__fx-played { opacity: 0; }
.la-step-forward:hover .la-step-forward__tri, .la-step-forward.la-on .la-step-forward__tri { animation: la-step-forward-tri 1.05s both; }
.la-step-forward:hover .la-step-forward__bar, .la-step-forward.la-on .la-step-forward__bar { animation: la-step-forward-bar 1.05s both; }
.la-step-forward:hover .la-step-forward__fx-played, .la-step-forward.la-on .la-step-forward__fx-played { animation: la-step-forward-ink 1.05s steps(1, end) both; }
.la-step-forward:hover .la-step-forward__level, .la-step-forward.la-on .la-step-forward__level { animation: la-step-forward-level 1.05s both; }
@keyframes la-step-forward-tri {
  0% { transform: none; }
  11.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: translate(0.65px, 0px); }
  32.38% { transform: translate(0.65px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.05% { transform: translate(1.3px, 0px); }
  53.33% { transform: translate(1.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translate(1.95px, 0px); }
  72.38% { transform: translate(1.95px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-step-forward-bar {
  0% { transform: none; }
  2.86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.43% { transform: translate(1.9px, 0px); }
  14.29% { transform: translate(1.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.81% { transform: translate(0.5px, 0px); }
  23.81% { transform: translate(0.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.38% { transform: translate(2.55px, 0px); }
  35.24% { transform: translate(2.55px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76% { transform: translate(1px, 0px); }
  44.76% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33% { transform: translate(3.2px, 0px); }
  56.19% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.71% { transform: translate(1.5px, 0px); }
  72.38% { transform: translate(1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-step-forward-ink {
  0% { opacity: 0; }
  11.43% { opacity: 1; }
  94.29% { opacity: 0; }
}
@keyframes la-step-forward-level {
  0% { transform: translate(-18px, 0px); }
  11.43% { transform: translate(-18px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.1% { transform: translate(-11.6px, 0px); }
  32.38% { transform: translate(-11.6px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.05% { transform: translate(-7px, 0px); }
  53.33% { transform: translate(-7px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translate(0px, 0px); }
  72.38% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: translate(18px, 0px); }
  99.62% { transform: translate(18px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-step-forward .la-step-forward__tri, .la-step-forward .la-step-forward__bar, .la-step-forward .la-step-forward__fx-played, .la-step-forward .la-step-forward__level { animation: none !important; } }
`

export function StepForwardIcon({ size = 24, animate, className, ...props }: StepForwardIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const playedId = `la-step-forward-played-${uid}`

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
      className={`la-step-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={playedId}>
          <rect className="la-step-forward__level" x="5" y="2" width="18" height="20" />
        </clipPath>
      </defs>
      <path className="la-step-forward__bar" d="M3 4v16" />
      <g className="la-step-forward__tri">
        <path d="M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
        <g clipPath={`url(#${playedId})`}>
          <path className="la-step-forward__fx-played" fill="currentColor" stroke="none" d="M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
        </g>
      </g>
    </svg>
  )
}

export default StepForwardIcon
