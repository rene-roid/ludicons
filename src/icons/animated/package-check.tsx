import { type SVGProps, useId } from 'react'

export interface PackageCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed and checked: the lid slides open, something drops in, the lid is shut, the tape is run over it, and the tick is flicked.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*).
const css = `
.la-package-check .la-package-check__fx-item, .la-package-check .la-package-check__fx-hole { opacity: 0; }
.la-package-check .la-package-check__fx-item { transform-box: view-box; transform-origin: 12px 7px; }
.la-package-check:hover .la-package-check__fx-hole, .la-package-check.la-on .la-package-check__fx-hole { animation: la-package-check-hole 0.98s both; }
.la-package-check:hover .la-package-check__tape, .la-package-check.la-on .la-package-check__tape { animation: la-package-check-tape 0.98s both; }
.la-package-check:hover .la-package-check__fx-item, .la-package-check.la-on .la-package-check__fx-item { animation: la-package-check-item 0.98s both; }
.la-package-check:hover .la-package-check__box, .la-package-check.la-on .la-package-check__box { animation: la-package-check-box 0.98s both; }
.la-package-check:hover .la-package-check__tick, .la-package-check.la-on .la-package-check__tick { animation: la-package-check-tick 0.98s both; }
@keyframes la-package-check-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.184% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.449%, 62.245% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.449% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.551%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-check-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.184% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.286% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.449% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.755%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-check-item {
  0% { opacity: 0; transform: translateY(-3.5px); animation-timing-function: steps(1, end); }
  23.469% { opacity: 1; transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.816% { opacity: 1; transform: none; animation-timing-function: linear; }
  45.918% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  46.02%, 100% { opacity: 0; transform: translateY(1px) scale(.3); }
}
@keyframes la-package-check-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.918% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.143% { transform: none; animation-timing-function: steps(1, end); }
  72.449% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.673% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-package-check-tick {
  0%, 57.143% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.714% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.959%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-package-check .la-package-check__fx-hole, .la-package-check .la-package-check__tape, .la-package-check .la-package-check__fx-item, .la-package-check .la-package-check__box, .la-package-check .la-package-check__tick { animation: none !important; } }
`

export function PackageCheckIcon({ size = 24, animate, className, ...props }: PackageCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-check-top-${uid}`
  const itemId = `la-package-check-item-${uid}`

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
      className={`la-package-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask id={itemId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-package-check__fx-item" cx="12" cy="7" r="2.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-package-check__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-check__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M12 22V12" />
        <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-check__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <path className="la-package-check__tick" pathLength={1} d="m16 17 2 2 4-4" />
    </svg>
  )
}

export default PackageCheckIcon
