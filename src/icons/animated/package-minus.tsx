import { type SVGProps, useId } from 'react'

export interface PackageMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken out: the lid slides open, the minus jabs the box in the side, and something comes up out of the dark and leaves over the
// top; then the empty box is shut again.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*).
const css = `
.la-package-minus .la-package-minus__fx-item, .la-package-minus .la-package-minus__fx-hole { opacity: 0; }
.la-package-minus .la-package-minus__fx-item { transform-box: view-box; transform-origin: 12px 7px; }
.la-package-minus:hover .la-package-minus__fx-hole, .la-package-minus.la-on .la-package-minus__fx-hole { animation: la-package-minus-hole 0.98s both; }
.la-package-minus:hover .la-package-minus__tape, .la-package-minus.la-on .la-package-minus__tape { animation: la-package-minus-tape 0.98s both; }
.la-package-minus:hover .la-package-minus__fx-item, .la-package-minus.la-on .la-package-minus__fx-item { animation: la-package-minus-item 0.98s both; }
.la-package-minus:hover .la-package-minus__box, .la-package-minus.la-on .la-package-minus__box { animation: la-package-minus-box 0.98s both; }
.la-package-minus:hover .la-package-minus__minus, .la-package-minus.la-on .la-package-minus__minus { animation: la-package-minus-minus 0.98s both; }
@keyframes la-package-minus-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.184% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.449%, 62.245% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.449% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.551%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-minus-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.184% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.286% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.449% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.755%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-minus-item {
  0% { opacity: 0; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  25.51% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.776% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.878% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.143% { opacity: 1; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  57.245%, 100% { opacity: 0; transform: none; }
}
@keyframes la-package-minus-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  25.51% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.735% { transform: none; animation-timing-function: steps(1, end); }
  72.449% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.673% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-package-minus-minus {
  0%, 13.265% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.408% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.51% { transform: translateX(-2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.673%, 40.816% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.224%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-minus .la-package-minus__fx-hole, .la-package-minus .la-package-minus__tape, .la-package-minus .la-package-minus__fx-item, .la-package-minus .la-package-minus__box, .la-package-minus .la-package-minus__minus { animation: none !important; } }
`

export function PackageMinusIcon({ size = 24, animate, className, ...props }: PackageMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-minus-top-${uid}`
  const itemId = `la-package-minus-item-${uid}`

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
      className={`la-package-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask id={itemId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-package-minus__fx-item" cx="12" cy="7" r="2.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-package-minus__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-minus__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M12 22V12" />
        <path d="M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-minus__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <path className="la-package-minus__minus" d="M16 17h6" />
    </svg>
  )
}

export default PackageMinusIcon
