import { type SVGProps, useId } from 'react'

export interface EyeClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pretending to sleep: the lid lifts a crack, the eye behind it sneaks a look left and a look right, is caught, and
// is squeezed shut again, lashes splaying.
const css = `
.la-eye-closed .la-eye-closed__fx-lid, .la-eye-closed .la-eye-closed__fx-peep { opacity: 0; }
.la-eye-closed .la-eye-closed__lashes { transform-box: view-box; transform-origin: 12px 8px; }
.la-eye-closed:hover .la-eye-closed__fx-lid, .la-eye-closed.la-on .la-eye-closed__fx-lid { animation: la-eye-closed-fx-lid-show 1.2s steps(1, end) both, la-eye-closed-fx-lid 1.2s both; }
.la-eye-closed:hover .la-eye-closed__fx-peep, .la-eye-closed.la-on .la-eye-closed__fx-peep { animation: la-eye-closed-fx-peep-show 1.2s steps(1, end) both, la-eye-closed-fx-peep 1.2s both; }
.la-eye-closed:hover .la-eye-closed__lashes, .la-eye-closed.la-on .la-eye-closed__lashes { animation: la-eye-closed-lashes 1.2s both; }
.la-eye-closed:hover .la-eye-closed__lid, .la-eye-closed.la-on .la-eye-closed__lid { animation: la-eye-closed-lid 1.2s both; }
@keyframes la-eye-closed-fx-lid-show {
  0% { opacity: 0; }
  5.83% { opacity: 1; }
  63.33% { opacity: 0; }
}
@keyframes la-eye-closed-fx-lid {
  0% { transform: translateY(1px); }
  5.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-closed-fx-peep-show {
  0% { opacity: 0; }
  5.83% { opacity: 1; }
  63.33% { opacity: 0; }
}
@keyframes la-eye-closed-fx-peep {
  0% { transform: none; }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateX(-3.6px); }
  25.83% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67% { transform: translateX(3.6px); }
  48.33% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-closed-lashes {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: translateY(1px); }
  61.67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.83% { transform: translateY(2.5px); }
  77.5% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-closed-lid {
  0% { transform: none; }
  61.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.83% { transform: translateY(1.5px); }
  77.5% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-eye-closed .la-eye-closed__fx-lid, .la-eye-closed .la-eye-closed__fx-peep, .la-eye-closed .la-eye-closed__lashes, .la-eye-closed .la-eye-closed__lid { animation: none !important; } }
`

export function EyeClosedIcon({ size = 24, animate, className, ...props }: EyeClosedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slitId = `la-eye-closed-slit-${uid}`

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
      className={`la-eye-closed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={slitId}>
          <path d="M2 8a17 17 0 0 1 20 0a10.645 10.645 0 0 1-20 0" />
        </clipPath>
      </defs>
      <path className="la-eye-closed__lid" d="M2 8a10.645 10.645 0 0 0 20 0" />
      <g className="la-eye-closed__lashes">
        <path d="m15 18-.722-3.25" />
        <path d="m20 15-1.726-2.05" />
        <path d="m4 15 1.726-2.05" />
        <path d="m9 18 .722-3.25" />
      </g>
      <path className="la-eye-closed__fx-lid" d="M2 8a17 17 0 0 1 20 0" />
      <g clipPath={`url(#${slitId})`}>
        <circle className="la-eye-closed__fx-peep" cx="12" cy="8.5" r="3.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default EyeClosedIcon
