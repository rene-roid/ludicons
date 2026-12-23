import { useId, type SVGProps } from 'react'

export interface BadgeInfoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The badge is made of metal: its rim floods inward until it is a solid seal, something happens on it in
// the bare metal, and it opens up again from the middle.
// Here's the info: the "i" unfolds. Its dot stretches out into a line of text and its stem comes apart into two more,
// the page is held long enough to read, and the lines fold back up into the "i".
const css = `
.la-badge-info .la-badge-info__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-info .la-badge-info__fx-ink { opacity: 0; }
.la-badge-info .la-badge-info__fx-stem, .la-badge-info .la-badge-info__fx-line-1, .la-badge-info .la-badge-info__fx-line-2, .la-badge-info .la-badge-info__fx-line-3 { opacity: 0; }
.la-badge-info:hover .la-badge-info__hole, .la-badge-info.la-on .la-badge-info__hole { animation: la-badge-info-hole 1.3s both; }
.la-badge-info:hover .la-badge-info__fx-ink, .la-badge-info.la-on .la-badge-info__fx-ink { animation: la-badge-info-ink 1.3s both; }
.la-badge-info:hover .la-badge-info__fx-stem, .la-badge-info.la-on .la-badge-info__fx-stem { animation: la-badge-info-stem 1.3s both; }
.la-badge-info:hover .la-badge-info__fx-line-1, .la-badge-info.la-on .la-badge-info__fx-line-1 { animation: la-badge-info-line-1 1.3s both; }
.la-badge-info:hover .la-badge-info__fx-line-2, .la-badge-info.la-on .la-badge-info__fx-line-2 { animation: la-badge-info-line-2 1.3s both; }
.la-badge-info:hover .la-badge-info__fx-line-3, .la-badge-info.la-on .la-badge-info__fx-line-3 { animation: la-badge-info-line-3 1.3s both; }
@keyframes la-badge-info-hole {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  13% { transform: scale(0); animation-timing-function: steps(1, end); }
  82% { transform: scale(.32); animation-timing-function: cubic-bezier(.3, .5, .7, 1); }
  93% { transform: scale(1); }
  100% { transform: scale(1); }
}
@keyframes la-badge-info-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-badge-info-stem {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  17% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: linear; }
  66% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74% { opacity: 1; stroke-dasharray: 1.05 3; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-badge-info-line-1 {
  0% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: linear; }
  17% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  30% { opacity: 1; stroke-dasharray: 1 3; animation-timing-function: linear; }
  62% { opacity: 1; stroke-dasharray: 1 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73% { opacity: 1; stroke-dasharray: .01 3; }
  100% { opacity: 1; stroke-dasharray: .01 3; }
}
@keyframes la-badge-info-line-2 {
  0% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: linear; }
  22% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  35% { opacity: 1; stroke-dasharray: 1 3; animation-timing-function: linear; }
  64% { opacity: 1; stroke-dasharray: 1 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; stroke-dasharray: .01 3; }
  100% { opacity: 1; stroke-dasharray: .01 3; }
}
@keyframes la-badge-info-line-3 {
  0% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: linear; }
  27% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  40% { opacity: 1; stroke-dasharray: 1 3; animation-timing-function: linear; }
  66% { opacity: 1; stroke-dasharray: 1 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77% { opacity: 1; stroke-dasharray: .01 3; }
  100% { opacity: 1; stroke-dasharray: .01 3; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-info .la-badge-info__hole, .la-badge-info .la-badge-info__fx-ink, .la-badge-info .la-badge-info__fx-stem, .la-badge-info .la-badge-info__fx-line-1, .la-badge-info .la-badge-info__fx-line-2, .la-badge-info .la-badge-info__fx-line-3 { animation: none !important; } }
`

export function BadgeInfoIcon({ size = 24, animate, className, ...props }: BadgeInfoIconProps) {
  const id = `la-badge-info-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-badge-info${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-badge-info__fx-stem" pathLength={1} d="M12 12v2.1" />
            <path className="la-badge-info__fx-stem" pathLength={1} d="M12 16v-2.1" />
            <path className="la-badge-info__fx-line-1" pathLength={1} d="M12 8h4.5" />
            <path className="la-badge-info__fx-line-1" pathLength={1} d="M12 8H7.5" />
            <path className="la-badge-info__fx-line-2" pathLength={1} d="M12 12h4.5" />
            <path className="la-badge-info__fx-line-2" pathLength={1} d="M12 12H7.5" />
            <path className="la-badge-info__fx-line-3" pathLength={1} d="M12 16h1" />
            <path className="la-badge-info__fx-line-3" pathLength={1} d="M12 16H7.5" />
            <path className="la-badge-info__hole" fill="#000" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-badge-info__hole" fill="#fff" stroke="#fff" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        </mask>
      </defs>
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      <g mask={`url(#${id}-bare)`}>
        <line x1="12" x2="12" y1="16" y2="12" />
        <line x1="12" x2="12.01" y1="8" y2="8" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-badge-info__fx-ink" fill="currentColor" stroke="none" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
      </g>
    </svg>
  )
}

export default BadgeInfoIcon
