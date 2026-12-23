import { useId, type SVGProps } from 'react'

export interface BadgeXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, and it opens up again from the middle.
// On this one the X is slashed into it with two hard strokes, each of which knocks the badge the way it cuts.
const css = `
.la-badge-x .la-badge-x__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-x .la-badge-x__fx-ink { opacity: 0; }
.la-badge-x .la-badge-x__fx-tick { opacity: 0; }
.la-badge-x .la-badge-x__fx-cut-1, .la-badge-x .la-badge-x__fx-cut-2 { opacity: 0; }
.la-badge-x:hover .la-badge-x__hole, .la-badge-x.la-on .la-badge-x__hole { animation: la-badge-x-hole 1.3s both; }
.la-badge-x:hover .la-badge-x__fx-ink, .la-badge-x.la-on .la-badge-x__fx-ink { animation: la-badge-x-ink 1.3s both; }
.la-badge-x:hover .la-badge-x__fx-cut-1, .la-badge-x.la-on .la-badge-x__fx-cut-1 { animation: la-badge-x-cut-1 1.3s both; }
.la-badge-x:hover .la-badge-x__fx-cut-2, .la-badge-x.la-on .la-badge-x__fx-cut-2 { animation: la-badge-x-cut-2 1.3s both; }
.la-badge-x:hover .la-badge-x__fx-tick, .la-badge-x.la-on .la-badge-x__fx-tick { animation: la-badge-x-tick 1.3s both; }
.la-badge-x:hover .la-badge-x__body, .la-badge-x.la-on .la-badge-x__body { animation: la-badge-x-body 1.3s both; }
@keyframes la-badge-x-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-x-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-x-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: linear; }
  28% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-x-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: linear; }
  48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-x-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, 1, 1); }
  63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  63.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; }
}
@keyframes la-badge-x-body {
  0% { transform: none; }
  23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translate(-.95px, .95px); animation-timing-function: linear; }
  31% { transform: translate(-.95px, .95px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39% { transform: none; animation-timing-function: linear; }
  43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.95px, .95px); animation-timing-function: linear; }
  51% { transform: translate(.95px, .95px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-x .la-badge-x__hole, .la-badge-x .la-badge-x__fx-ink, .la-badge-x .la-badge-x__fx-cut-1, .la-badge-x .la-badge-x__fx-cut-2, .la-badge-x .la-badge-x__fx-tick, .la-badge-x .la-badge-x__body { animation: none !important; } }
`

export function BadgeXIcon({ size = 24, animate, className, ...props }: BadgeXIconProps) {
  const id = `la-badge-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-x__fx-cut-1" pathLength={1} d="M15 9 9 15" />
            <path className="la-badge-x__fx-cut-2" pathLength={1} d="M9 9l6 6" />
            <path className="la-badge-x__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-x__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <g className="la-badge-x__body">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <g mask={`url(#${id}-bare)`}>
          <line x1="15" x2="9" y1="9" y2="15" />
          <line x1="9" x2="15" y1="9" y2="15" />
        </g>
        <g mask={`url(#${id}-ink)`}>
          <path className="la-badge-x__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </g>
      </g>
      <path className="la-badge-x__fx-tick" pathLength={1} d="M20.7 3.3l1.7-1.7" />
      <path className="la-badge-x__fx-tick" pathLength={1} d="M3.3 3.3 1.6 1.6" />
      <path className="la-badge-x__fx-tick" pathLength={1} d="M20.7 20.7l1.7 1.7" />
      <path className="la-badge-x__fx-tick" pathLength={1} d="M3.3 20.7l-1.7 1.7" />
    </svg>
  )
}

export default BadgeXIcon
