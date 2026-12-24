import { type SVGProps, useId } from 'react'

export interface SkipBackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Previous track: the triangle fills up from its flat side to its tip, pushes against the bar and moves it on a
// little; then the fill runs out through the tip as they ease back.
const css = `
.la-skip-back .la-skip-back__fx-played { opacity: 0; }
.la-skip-back:hover .la-skip-back__tri, .la-skip-back.la-on .la-skip-back__tri { animation: la-skip-back-tri 1s both; }
.la-skip-back:hover .la-skip-back__bar, .la-skip-back.la-on .la-skip-back__bar { animation: la-skip-back-bar 1s both; }
.la-skip-back:hover .la-skip-back__fx-played, .la-skip-back.la-on .la-skip-back__fx-played { animation: la-skip-back-fx-played 1s both; }
.la-skip-back:hover .la-skip-back__level, .la-skip-back.la-on .la-skip-back__level { animation: la-skip-back-level 1s both; }
@keyframes la-skip-back-tri {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 61% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-skip-back-bar {
  0%, 40.5% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  52%, 61% { transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-skip-back-fx-played {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-skip-back-level {
  0%, 2% { transform: translate(18px, 0px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  44%, 61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: translate(-18px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-skip-back .la-skip-back__tri, .la-skip-back .la-skip-back__bar, .la-skip-back .la-skip-back__fx-played, .la-skip-back .la-skip-back__level { animation: none !important; } }
`

export function SkipBackIcon({ size = 24, animate, className, ...props }: SkipBackIconProps) {
  const id = `la-skip-back-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-skip-back${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-level`}>
          <rect className="la-skip-back__level" x="5" y="2" width="18" height="20" />
        </clipPath>
      </defs>
      <path className="la-skip-back__bar" d="M3 20V4" />
      <g className="la-skip-back__tri">
        <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-skip-back__fx-played" fill="currentColor" stroke="none" d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
        </g>
      </g>
    </svg>
  )
}

export default SkipBackIcon
