import { type SVGProps, useId } from 'react'

export interface RoadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Driving: dark tarmac runs up the road, the white lines down the middle come towards you, growing as they get
// nearer, and slow down to a stop where they started as the tarmac runs off over the horizon. The lines are one
// long stand-in cut into dashes.
const css = `
.la-road .la-road__fx-run { opacity: 0; }
.la-road .la-road__fx-tar { opacity: 0; }
.la-road:hover .la-road__fx-run, .la-road.la-on .la-road__fx-run { animation: la-road-fx-run 1s both; }
.la-road:hover .la-road__line, .la-road.la-on .la-road__line { animation: la-road-line 1s both; }
.la-road:hover .la-road__fx-tar, .la-road.la-on .la-road__fx-tar { animation: la-road-fx-tar 1s both; }
@keyframes la-road-fx-run {
  0%, 2% { opacity: 1; stroke-dasharray: 0 0 0 0 2 4 3 5 4 30; animation-timing-function: linear; }
  5.6% { opacity: 1; stroke-dasharray: 0 0 0 0.04 2.01 4.01 3.01 5.01 3.92 30; animation-timing-function: linear; }
  9.2% { opacity: 1; stroke-dasharray: 0 0 0 0.15 2.04 4.05 3.03 5.05 3.68 30; animation-timing-function: linear; }
  12.8% { opacity: 1; stroke-dasharray: 0 0 0 0.34 2.08 4.1 3.07 5.12 3.29 30; animation-timing-function: linear; }
  16.4% { opacity: 1; stroke-dasharray: 0 0 0 0.6 2.14 4.17 3.13 5.21 2.76 30; animation-timing-function: linear; }
  20% { opacity: 1; stroke-dasharray: 0 0 0 0.93 2.21 4.24 3.19 5.32 2.11 30; animation-timing-function: linear; }
  23.6% { opacity: 1; stroke-dasharray: 0 0 0 1.34 2.28 4.32 3.27 5.47 1.32 30; animation-timing-function: linear; }
  27.2% { opacity: 1; stroke-dasharray: 0 0 0 1.82 2.37 4.39 3.36 5.64 0.42 30; animation-timing-function: linear; }
  30.8% { opacity: 1; stroke-dasharray: 0 0 0 2.38 2.47 4.46 3.45 5.24 0 30; animation-timing-function: linear; }
  34.4% { opacity: 1; stroke-dasharray: 0 0 0 3 2.56 4.54 3.55 4.34 0 30; animation-timing-function: linear; }
  38% { opacity: 1; stroke-dasharray: 0 0 0.34 3.35 2.67 4.62 3.66 3.36 0 30; animation-timing-function: linear; }
  41.6% { opacity: 1; stroke-dasharray: 0 0 0.84 3.59 2.78 4.72 3.77 2.31 0 30; animation-timing-function: linear; }
  45.2% { opacity: 1; stroke-dasharray: 0 0 1.39 3.81 2.89 4.85 3.88 1.18 0 30; animation-timing-function: linear; }
  48.8% { opacity: 1; stroke-dasharray: 0 0 0 0 2 4 3 5 4 30; animation-timing-function: linear; }
  52.4% { opacity: 1; stroke-dasharray: 0 0 0 0.53 2.12 4.15 3.12 5.19 2.89 30; animation-timing-function: linear; }
  56% { opacity: 1; stroke-dasharray: 0 0 0 1.12 2.24 4.28 3.23 5.39 1.75 30; animation-timing-function: linear; }
  59.6% { opacity: 1; stroke-dasharray: 0 0 0 1.73 2.35 4.38 3.34 5.61 0.6 30; animation-timing-function: linear; }
  63.2% { opacity: 1; stroke-dasharray: 0 0 0 2.35 2.46 4.46 3.45 5.28 0 30; animation-timing-function: linear; }
  66.8% { opacity: 1; stroke-dasharray: 0 0 0 2.98 2.56 4.54 3.55 4.38 0 30; animation-timing-function: linear; }
  70.4% { opacity: 1; stroke-dasharray: 0 0 0.27 3.31 2.65 4.61 3.64 3.51 0 30; animation-timing-function: linear; }
  74% { opacity: 1; stroke-dasharray: 0 0 0.65 3.5 2.73 4.68 3.73 2.7 0 30; animation-timing-function: linear; }
  77.6% { opacity: 1; stroke-dasharray: 0 0 1.01 3.66 2.81 4.76 3.81 1.96 0 30; animation-timing-function: linear; }
  81.2% { opacity: 1; stroke-dasharray: 0 0 1.33 3.79 2.87 4.83 3.87 1.31 0 30; animation-timing-function: linear; }
  84.8% { opacity: 1; stroke-dasharray: 0 0 1.61 3.88 2.93 4.9 3.93 0.76 0 30; animation-timing-function: linear; }
  88.4% { opacity: 1; stroke-dasharray: 0 0 1.82 3.95 2.97 4.95 3.97 0.35 0 30; animation-timing-function: linear; }
  92% { opacity: 1; stroke-dasharray: 0 0 1.95 3.99 2.99 4.99 3.99 0.09 0 30; animation-timing-function: linear; }
  95.6% { opacity: 1; stroke-dasharray: 0 0 0 0 2 4 3 5 4 30; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; stroke-dasharray: 0 0 0 0 2 4 3 5 4 30; }
}
@keyframes la-road-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 1; }
}
@keyframes la-road-fx-tar {
  0%, 2% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  30%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  93%, 100% { opacity: 1; transform: translateY(-19px); }
}
@media (prefers-reduced-motion: reduce) { .la-road .la-road__fx-run, .la-road .la-road__line, .la-road .la-road__fx-tar { animation: none !important; } }
`

export function RoadIcon({ size = 24, animate, className, ...props }: RoadIconProps) {
  const id = `la-road-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-road${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-road__fx-tar" d="M1 3h22v18H1z" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z" fill="#fff" stroke="none" />
          <path className="la-road__fx-run" stroke="#000" d="M12 3v18" />
        </mask>
      </defs>
      <path className="la-road__line" d="M12 17v4" />
      <path className="la-road__line" d="M12 5V3" />
      <path className="la-road__line" d="M12 9v3" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-road__fx-run" d="M12 3v18" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-road__fx-tar" d="M1 3h22v18H1z" fill="currentColor" stroke="none" />
      </g>
      <path d="M2.077 18.449A2 2 0 0 0 4 21h16a2 2 0 0 0 1.924-2.55l-4-14A2 2 0 0 0 16 3H8a2 2 0 0 0-1.924 1.45z" />
    </svg>
  )
}

export default RoadIcon
