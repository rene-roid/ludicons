import { type SVGProps, useId } from 'react'

export interface FlagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flagged: the cloth is furled in to its pole and unfurls again, solid now, its free edge riding up and down
// the waves; it stands for a beat, and the ink blows off through the edge.
const css = `
.la-flag .la-flag__fx-fly { opacity: 0; }
.la-flag:hover .la-flag__cloth, .la-flag.la-on .la-flag__cloth { animation: la-flag-cloth 0.95s both; }
.la-flag:hover .la-flag__fx-fly, .la-flag.la-on .la-flag__fx-fly { animation: la-flag-fly 0.95s both; }
.la-flag:hover .la-flag__fx-fly-edge, .la-flag.la-on .la-flag__fx-fly-edge { animation: la-flag-edge 0.95s both; }
.la-flag:hover .la-flag__fx-fly-to, .la-flag.la-on .la-flag__fx-fly-to { animation: la-flag-to 0.95s both; }
.la-flag:hover .la-flag__fx-fly-ink, .la-flag.la-on .la-flag__fx-fly-ink { animation: la-flag-ink 0.95s both; }
@keyframes la-flag-cloth {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.05% { opacity: 0; animation-timing-function: steps(1, end); }
  96.84%, 100% { opacity: 1; }
}
@keyframes la-flag-fly {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.05% { opacity: 1; animation-timing-function: steps(1, end); }
  96.84%, 100% { opacity: 0; }
}
@keyframes la-flag-edge {
  0% { transform: none; animation-timing-function: linear; }
  5.68% { transform: translate(-1.52px, 0.4px); animation-timing-function: linear; }
  9.16% { transform: translate(-4.11px, 0.93px); animation-timing-function: linear; }
  12.63% { transform: translate(-7.3px, 0.43px); animation-timing-function: linear; }
  16.11% { transform: translate(-10.49px, -0.7px); animation-timing-function: linear; }
  19.58% { transform: translate(-13.08px, -0.86px); animation-timing-function: linear; }
  24.21% { transform: translate(-14.6px, -0.36px); animation-timing-function: linear; }
  28.42% { transform: translate(-14.6px, -0.36px); animation-timing-function: linear; }
  31.26% { transform: translate(-11.58px, -0.92px); animation-timing-function: linear; }
  34.11% { transform: translate(-8.94px, -0.17px); animation-timing-function: linear; }
  37.47% { transform: translate(-6.25px, 0.77px); animation-timing-function: linear; }
  41.26% { transform: translate(-3.92px, 0.91px); animation-timing-function: linear; }
  45.47% { transform: translate(-1.94px, 0.52px); animation-timing-function: linear; }
  50.63% { transform: translate(-0.52px, 0.14px); animation-timing-function: linear; }
  56.84% { transform: none; animation-timing-function: linear; }
  100% { transform: none; animation-timing-function: linear; }
}
@keyframes la-flag-to {
  0% { transform: none; animation-timing-function: linear; }
  5.68% { transform: translate(-1.52px, 0px); animation-timing-function: linear; }
  9.16% { transform: translate(-4.11px, 0px); animation-timing-function: linear; }
  12.63% { transform: translate(-7.3px, 0px); animation-timing-function: linear; }
  16.11% { transform: translate(-10.49px, 0px); animation-timing-function: linear; }
  19.58% { transform: translate(-13.08px, 0px); animation-timing-function: linear; }
  24.21% { transform: translate(-14.6px, 0px); animation-timing-function: linear; }
  28.42% { transform: translate(-14.6px, 0px); animation-timing-function: linear; }
  31.26% { transform: translate(-11.58px, 0px); animation-timing-function: linear; }
  34.11% { transform: translate(-8.94px, 0px); animation-timing-function: linear; }
  37.47% { transform: translate(-6.25px, 0px); animation-timing-function: linear; }
  41.26% { transform: translate(-3.92px, 0px); animation-timing-function: linear; }
  45.47% { transform: translate(-1.94px, 0px); animation-timing-function: linear; }
  50.63% { transform: translate(-0.52px, 0px); animation-timing-function: linear; }
  56.84% { transform: none; animation-timing-function: linear; }
  100% { transform: none; animation-timing-function: linear; }
}
@keyframes la-flag-ink {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  25.26% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  71.58% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { transform: translate(18px, 0px); opacity: 1; animation-timing-function: steps(1, end); }
  95.26%, 100% { transform: translate(18px, 0px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flag .la-flag__cloth, .la-flag .la-flag__fx-fly, .la-flag .la-flag__fx-fly-edge, .la-flag .la-flag__fx-fly-to, .la-flag .la-flag__fx-fly-ink { animation: none !important; } }
`

export function FlagIcon({ size = 24, animate, className, ...props }: FlagIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const toId = `la-flag-to-${uid}`
  const clothId = `la-flag-cloth-${uid}`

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
      className={`la-flag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={toId}>
          <path className="la-flag__fx-fly-to" d="M-2 0h22v24H-2z" />
        </clipPath>
        <clipPath id={clothId}>
          <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
        </clipPath>
      </defs>
      <path className="la-flag__cloth" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
      <g className="la-flag__fx-fly">
        <path className="la-flag__fx-fly-in" d="M4 22V4" />
        <g clipPath={`url(#${toId})`}>
          <path className="la-flag__fx-fly-in" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />
          <g clipPath={`url(#${clothId})`}>
            <path className="la-flag__fx-fly-ink" fill="currentColor" stroke="none" d="M3 0h18v18H3z" />
          </g>
        </g>
        <path className="la-flag__fx-fly-edge" d="M20 3v11.8" />
      </g>
    </svg>
  )
}

export default FlagIcon
