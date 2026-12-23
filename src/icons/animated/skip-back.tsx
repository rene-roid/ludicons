import { type SVGProps, useId } from 'react'

export interface SkipBackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Previous track: the song runs backwards, slowly filling the triangle from its flat side; then it is skipped: the
// rest floods in at once and the triangle charges the bar and knocks it out past the left edge. The fill leaves
// through the tip as they ease back (skip-forward, mirrored).
const css = `
.la-skip-back { overflow: visible; }
.la-skip-back .la-skip-back__fx-played { opacity: 0; }
.la-skip-back:hover .la-skip-back__tri, .la-skip-back.la-on .la-skip-back__tri { animation: la-skip-back-tri 1.05s both; }
.la-skip-back:hover .la-skip-back__bar, .la-skip-back.la-on .la-skip-back__bar { animation: la-skip-back-bar 1.05s both; }
.la-skip-back:hover .la-skip-back__fx-played, .la-skip-back.la-on .la-skip-back__fx-played { animation: la-skip-back-ink 1.05s steps(1, end) both; }
.la-skip-back:hover .la-skip-back__level, .la-skip-back.la-on .la-skip-back__level { animation: la-skip-back-level 1.05s both; }
@keyframes la-skip-back-tri {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95% { transform: translate(1px, 0px); }
  42.86% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.43% { transform: translate(-3.6px, 0px); }
  66.67% { transform: translate(-3.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { transform: none; }
  100% { transform: none; }
}
@keyframes la-skip-back-bar {
  0% { transform: none; }
  48.1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.19% { transform: translate(-4px, 0px); }
  66.67% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { transform: none; }
  100% { transform: none; }
}
@keyframes la-skip-back-ink {
  0% { opacity: 0; }
  3.81% { opacity: 1; }
  91.43% { opacity: 0; }
}
@keyframes la-skip-back-level {
  0% { transform: translate(15.6px, 0px); animation-timing-function: linear; }
  41.9% { transform: translate(10.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.43% { transform: translate(0px, 0px); }
  66.67% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48% { transform: translate(-19px, 0px); }
  99.62% { transform: translate(-19px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-skip-back .la-skip-back__tri, .la-skip-back .la-skip-back__bar, .la-skip-back .la-skip-back__fx-played, .la-skip-back .la-skip-back__level { animation: none !important; } }
`

export function SkipBackIcon({ size = 24, animate, className, ...props }: SkipBackIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const playedId = `la-skip-back-played-${uid}`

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
        <clipPath id={playedId}>
          <rect className="la-skip-back__level" x="5" y="2" width="18" height="20" />
        </clipPath>
      </defs>
      <path className="la-skip-back__bar" d="M3 20V4" />
      <g className="la-skip-back__tri">
        <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
        <g clipPath={`url(#${playedId})`}>
          <path className="la-skip-back__fx-played" fill="currentColor" stroke="none" d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
        </g>
      </g>
    </svg>
  )
}

export default SkipBackIcon
