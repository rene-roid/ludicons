import { type SVGProps, useId } from 'react'

export interface PackageXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cancelled: the lid slides open, something drops in, and the X is pulled out; the lid is shut, the tape is run
// over it, and the X is struck across the box again in two bold strokes, and the box takes each blow. The lid
// is shared by package-*.
const css = `
.la-package-x .la-package-x__fx-item, .la-package-x .la-package-x__fx-hole { opacity: 0; }
.la-package-x .la-package-x__fx-item { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-package-x:hover .la-package-x__fx-hole, .la-package-x.la-on .la-package-x__fx-hole { animation: la-package-x-hole 0.98s both; }
.la-package-x:hover .la-package-x__tape, .la-package-x.la-on .la-package-x__tape { animation: la-package-x-tape 0.98s both; }
.la-package-x:hover .la-package-x__fx-item, .la-package-x.la-on .la-package-x__fx-item { animation: la-package-x-item 0.98s both; }
.la-package-x:hover .la-package-x__box, .la-package-x.la-on .la-package-x__box { animation: la-package-x-box 0.98s both; }
.la-package-x:hover .la-package-x__x, .la-package-x.la-on .la-package-x__x { animation: la-package-x-weight 0.98s both; }
.la-package-x:hover .la-package-x__one, .la-package-x.la-on .la-package-x__one { animation: la-package-x-one 0.98s both; }
.la-package-x:hover .la-package-x__two, .la-package-x.la-on .la-package-x__two { animation: la-package-x-two 0.98s both; }
@keyframes la-package-x-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.18% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.45%, 62.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.45% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.55%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-x-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.29% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-x-item {
  0% { opacity: 0; transform: translate(0px, -3.5px); animation-timing-function: steps(1, end); }
  23.47% { opacity: 1; transform: translate(0px, -3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.82% { opacity: 1; transform: none; animation-timing-function: linear; }
  45.92% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  46.02%, 100% { opacity: 0; transform: translateY(1px) scale(.3); }
}
@keyframes la-package-x-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.92% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.14% { transform: none; animation-timing-function: steps(1, end); }
  72.45% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.55% { transform: translate(0px, 0.4px); animation-timing-function: steps(1, end); }
  80.1% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.69% { transform: translate(0px, 0.4px); animation-timing-function: steps(1, end); }
  88.27% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-package-x-weight {
  0%, 71.43% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  71.53%, 87.76% { stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.98%, 100% { stroke-width: 2px; }
}
@keyframes la-package-x-one {
  0%, 51.02% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.22% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  61.33% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  72.96% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  80.1%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-package-x-two {
  0%, 56.12% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.33% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  66.43% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  81.12% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  88.27%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-package-x .la-package-x__fx-hole, .la-package-x .la-package-x__tape, .la-package-x .la-package-x__fx-item, .la-package-x .la-package-x__box, .la-package-x .la-package-x__x, .la-package-x .la-package-x__one, .la-package-x .la-package-x__two { animation: none !important; } }
`

export function PackageXIcon({ size = 24, animate, className, ...props }: PackageXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-x-top-${uid}`
  const itemId = `la-package-x-item-${uid}`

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
      className={`la-package-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={itemId}>
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-package-x__fx-item" cx="12" cy="7" r="2.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-package-x__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-x__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M12 22V12" />
        <path d="M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-x__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <g className="la-package-x__x">
        <path className="la-package-x__one" pathLength={1} d="m16.5 14.5 5 5" />
        <path className="la-package-x__two" pathLength={1} d="m16.5 19.5 5-5" />
      </g>
    </svg>
  )
}

export default PackageXIcon
