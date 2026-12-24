import { type SVGProps, useId } from 'react'

export interface PackagePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more thing: the lid slides open, the plus is pressed in and turns up over the open box, drops into it, the lid is shut and
// taped, and the plus pops up again in its place.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*).
const css = `
.la-package-plus .la-package-plus__fx-item, .la-package-plus .la-package-plus__fx-hole { opacity: 0; }
.la-package-plus .la-package-plus__fx-item { transform-box: view-box; transform-origin: 12px 7px; }
.la-package-plus .la-package-plus__plus { transform-box: view-box; transform-origin: 19px 17px; }
.la-package-plus:hover .la-package-plus__fx-hole, .la-package-plus.la-on .la-package-plus__fx-hole { animation: la-package-plus-hole 0.98s both; }
.la-package-plus:hover .la-package-plus__tape, .la-package-plus.la-on .la-package-plus__tape { animation: la-package-plus-tape 0.98s both; }
.la-package-plus:hover .la-package-plus__fx-item, .la-package-plus.la-on .la-package-plus__fx-item { animation: la-package-plus-item 0.98s both; }
.la-package-plus:hover .la-package-plus__box, .la-package-plus.la-on .la-package-plus__box { animation: la-package-plus-box 0.98s both; }
.la-package-plus:hover .la-package-plus__plus, .la-package-plus.la-on .la-package-plus__plus { animation: la-package-plus-plus 0.98s both; }
@keyframes la-package-plus-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.184% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.449%, 62.245% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.449% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.551%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-plus-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.184% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.286% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.449% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.755%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-plus-item {
  0% { opacity: 0; transform: translateY(-3.5px); animation-timing-function: steps(1, end); }
  24.49% { opacity: 1; transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.398% { opacity: 1; transform: none; animation-timing-function: linear; }
  47.959% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  48.061%, 100% { opacity: 0; transform: translateY(1px) scale(.3); }
}
@keyframes la-package-plus-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  47.959% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.184% { transform: none; animation-timing-function: steps(1, end); }
  72.449% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.673% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-package-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.122% { transform: scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.429% { transform: scale(.25); animation-timing-function: steps(1, end); }
  21.531% { transform: scale(0); animation-timing-function: steps(1, end); }
  75.51% { transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.837%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-plus .la-package-plus__fx-hole, .la-package-plus .la-package-plus__tape, .la-package-plus .la-package-plus__fx-item, .la-package-plus .la-package-plus__box, .la-package-plus .la-package-plus__plus { animation: none !important; } }
`

export function PackagePlusIcon({ size = 24, animate, className, ...props }: PackagePlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-plus-top-${uid}`
  const itemId = `la-package-plus-item-${uid}`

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
      className={`la-package-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask id={itemId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-package-plus__fx-item" stroke="#000" strokeWidth={2.2} d="M9.7 7h4.6M12 4.7v4.6" />
        </mask>
      </defs>
      <g className="la-package-plus__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-plus__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M12 22V12" />
        <path d="M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-plus__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <g className="la-package-plus__plus">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
    </svg>
  )
}

export default PackagePlusIcon
