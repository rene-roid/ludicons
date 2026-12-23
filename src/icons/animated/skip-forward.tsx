import { type SVGProps, useId } from 'react'

export interface SkipForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next track: the song plays, slowly filling the triangle from its flat side; then it is skipped: the rest floods in
// at once and the triangle charges the bar and knocks it out past the edge. The fill leaves through the tip as they
// ease back.
const css = `
.la-skip-forward { overflow: visible; }
.la-skip-forward .la-skip-forward__fx-played { opacity: 0; }
.la-skip-forward:hover .la-skip-forward__tri, .la-skip-forward.la-on .la-skip-forward__tri { animation: la-skip-forward-tri 1.05s both; }
.la-skip-forward:hover .la-skip-forward__bar, .la-skip-forward.la-on .la-skip-forward__bar { animation: la-skip-forward-bar 1.05s both; }
.la-skip-forward:hover .la-skip-forward__fx-played, .la-skip-forward.la-on .la-skip-forward__fx-played { animation: la-skip-forward-ink 1.05s steps(1, end) both; }
.la-skip-forward:hover .la-skip-forward__level, .la-skip-forward.la-on .la-skip-forward__level { animation: la-skip-forward-level 1.05s both; }
@keyframes la-skip-forward-tri {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95% { transform: translate(-1px, 0px); }
  42.86% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.43% { transform: translate(3.6px, 0px); }
  66.67% { transform: translate(3.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { transform: none; }
  100% { transform: none; }
}
@keyframes la-skip-forward-bar {
  0% { transform: none; }
  48.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.19% { transform: translate(4px, 0px); }
  66.67% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { transform: none; }
  100% { transform: none; }
}
@keyframes la-skip-forward-ink {
  0% { opacity: 0; }
  3.81% { opacity: 1; }
  91.43% { opacity: 0; }
}
@keyframes la-skip-forward-level {
  0% { transform: translate(-15.6px, 0px); animation-timing-function: linear; }
  41.9% { transform: translate(-10.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.43% { transform: translate(0px, 0px); }
  66.67% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { transform: translate(19px, 0px); }
  99.62% { transform: translate(19px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-skip-forward .la-skip-forward__tri, .la-skip-forward .la-skip-forward__bar, .la-skip-forward .la-skip-forward__fx-played, .la-skip-forward .la-skip-forward__level { animation: none !important; } }
`

export function SkipForwardIcon({ size = 24, animate, className, ...props }: SkipForwardIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const playedId = `la-skip-forward-played-${uid}`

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
      className={`la-skip-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={playedId}>
          <rect className="la-skip-forward__level" x="1" y="2" width="18" height="20" />
        </clipPath>
      </defs>
      <path className="la-skip-forward__bar" d="M21 4v16" />
      <g className="la-skip-forward__tri">
        <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
        <g clipPath={`url(#${playedId})`}>
          <path className="la-skip-forward__fx-played" fill="currentColor" stroke="none" d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
        </g>
      </g>
    </svg>
  )
}

export default SkipForwardIcon
