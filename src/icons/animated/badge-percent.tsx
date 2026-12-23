import { useId, type SVGProps } from 'react'

export interface BadgePercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, and it opens up again from the middle.
// Price slashed: the bar of the percent sign shoots out both ways and cuts the seal clean in half, the two halves part
// along the cut with a dot each, then clap back together and the bar draws in to its length.
const css = `
.la-badge-percent .la-badge-percent__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-percent .la-badge-percent__fx-ink { opacity: 0; }
.la-badge-percent .la-badge-percent__fx-slash { opacity: 0; }
.la-badge-percent .la-badge-percent__fx-half-1, .la-badge-percent .la-badge-percent__fx-half-2 { opacity: 0; }
.la-badge-percent:hover .la-badge-percent__hole, .la-badge-percent.la-on .la-badge-percent__hole { animation: la-badge-percent-hole 1.3s both; }
.la-badge-percent:hover .la-badge-percent__fx-ink, .la-badge-percent.la-on .la-badge-percent__fx-ink { animation: la-badge-percent-ink 1.3s both; }
.la-badge-percent:hover .la-badge-percent__outline, .la-badge-percent.la-on .la-badge-percent__outline { animation: la-badge-percent-outline 1.3s both; }
.la-badge-percent:hover .la-badge-percent__fx-slash, .la-badge-percent.la-on .la-badge-percent__fx-slash { animation: la-badge-percent-slash 1.3s both; }
.la-badge-percent:hover .la-badge-percent__fx-half-1, .la-badge-percent.la-on .la-badge-percent__fx-half-1 { animation: la-badge-percent-half-1 1.3s both; }
.la-badge-percent:hover .la-badge-percent__fx-half-2, .la-badge-percent.la-on .la-badge-percent__fx-half-2 { animation: la-badge-percent-half-2 1.3s both; }
@keyframes la-badge-percent-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-percent-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  31% { opacity: 0; animation-timing-function: steps(1, end); }
  71% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-percent-outline {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31% { opacity: 0; animation-timing-function: steps(1, end); }
  71% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-badge-percent-slash {
  0% { opacity: 1; stroke-dasharray: .3 3; animation-timing-function: linear; }
  22% { opacity: 1; stroke-dasharray: .3 3; animation-timing-function: cubic-bezier(.6, 0, .6, 1); }
  31% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  71% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: .3 3; }
  100% { opacity: 1; stroke-dasharray: .3 3; }
}
@keyframes la-badge-percent-half-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42% { opacity: 1; transform: translate(-.95px, -.95px); animation-timing-function: linear; }
  59% { opacity: 1; transform: translate(-.95px, -.95px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; transform: none; animation-timing-function: linear; }
  71% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-badge-percent-half-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42% { opacity: 1; transform: translate(.95px, .95px); animation-timing-function: linear; }
  59% { opacity: 1; transform: translate(.95px, .95px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { opacity: 1; transform: none; animation-timing-function: linear; }
  71% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  71.1% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-percent .la-badge-percent__hole, .la-badge-percent .la-badge-percent__fx-ink, .la-badge-percent .la-badge-percent__outline, .la-badge-percent .la-badge-percent__fx-slash, .la-badge-percent .la-badge-percent__fx-half-1, .la-badge-percent .la-badge-percent__fx-half-2 { animation: none !important; } }
`

export function BadgePercentIcon({ size = 24, animate, className, ...props }: BadgePercentIconProps) {
  const id = `la-badge-percent-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M9 9h.01" />
            <path d="M15 15h.01" />
            <path d="m15 9-6 6" />
            <path className="la-badge-percent__fx-slash" pathLength={1} d="M12 12 22 2" />
            <path className="la-badge-percent__fx-slash" pathLength={1} d="M12 12 2 22" />
            <path className="la-badge-percent__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-percent__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
        <mask id={`${id}-half-1`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0H22.59L0 22.59z" />
          <path stroke="#000" d="M9 9h.01" />
        </mask>
        <mask id={`${id}-half-2`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M24 24H1.41L24 1.41z" />
          <path stroke="#000" d="M15 15h.01" />
        </mask>
      </defs>
      <path className="la-badge-percent__outline" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m15 9-6 6" />
        <path d="M9 9h.01" />
        <path d="M15 15h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-percent__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <g mask={`url(#${id}-half-1)`} className="la-badge-percent__fx-half-1">
        <path className="la-badge-percent__fx-half-1-face" fill="currentColor" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
      <g mask={`url(#${id}-half-2)`} className="la-badge-percent__fx-half-2">
        <path className="la-badge-percent__fx-half-2-face" fill="currentColor" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgePercentIcon
