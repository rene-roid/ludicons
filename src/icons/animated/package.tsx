import { type SVGProps, useId } from 'react'

export interface PackageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed: the lid slides open, something drops in, the lid is shut and the tape is run over it, and the box takes each blow.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*).
const css = `
.la-package .la-package__fx-item, .la-package .la-package__fx-hole { opacity: 0; }
.la-package .la-package__fx-item { transform-box: view-box; transform-origin: 12px 7px; }
.la-package:hover .la-package__fx-hole, .la-package.la-on .la-package__fx-hole { animation: la-package-hole 0.98s both; }
.la-package:hover .la-package__tape, .la-package.la-on .la-package__tape { animation: la-package-tape 0.98s both; }
.la-package:hover .la-package__fx-item, .la-package.la-on .la-package__fx-item { animation: la-package-item 0.98s both; }
.la-package:hover .la-package__box, .la-package.la-on .la-package__box { animation: la-package-box 0.98s both; }
@keyframes la-package-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.184% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.449%, 62.245% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.449% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.551%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.184% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.286% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.449% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.755%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-item {
  0% { opacity: 0; transform: translateY(-3.5px); animation-timing-function: steps(1, end); }
  23.469% { opacity: 1; transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.816% { opacity: 1; transform: none; animation-timing-function: linear; }
  45.918% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  46.02%, 100% { opacity: 0; transform: translateY(1px) scale(.3); }
}
@keyframes la-package-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.918% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.143% { transform: none; animation-timing-function: steps(1, end); }
  72.449% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.673% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package .la-package__fx-hole, .la-package .la-package__tape, .la-package .la-package__fx-item, .la-package .la-package__box { animation: none !important; } }
`

export function PackageIcon({ size = 24, animate, className, ...props }: PackageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-top-${uid}`
  const itemId = `la-package-item-${uid}`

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
      className={`la-package${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask id={itemId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-package__fx-item" cx="12" cy="7" r="2.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-package__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path d="M12 22V12" />
        <polyline points="3.29 7 12 12 20.71 7" />
        <path className="la-package__tape" pathLength={1} d="m7.5 4.27 9 5.15" />
      </g>
    </svg>
  )
}

export default PackageIcon
