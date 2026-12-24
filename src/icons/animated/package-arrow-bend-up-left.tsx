import { type SVGProps, useId } from 'react'

export interface PackageArrowBendUpLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Return: the lid slides open, something drops in, and the arrow is drawn back round its bend; the lid is shut,
// the tape is run over it, and the arrow shoots off to the left, bold: back it goes. The lid is shared by
// package-*.
const css = `
.la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__fx-item, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__fx-hole { opacity: 0; }
.la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__fx-item { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__fx-hole, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__fx-hole { animation: la-package-arrow-bend-up-left-hole 0.98s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__tape, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__tape { animation: la-package-arrow-bend-up-left-tape 0.98s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__fx-item, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__fx-item { animation: la-package-arrow-bend-up-left-item 0.98s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__box, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__box { animation: la-package-arrow-bend-up-left-box 0.98s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__arrow, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__arrow { animation: la-package-arrow-bend-up-left-weight 0.98s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__head, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__head { animation: la-package-arrow-bend-up-left-head 0.98s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__shaft, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__shaft { animation: la-package-arrow-bend-up-left-shaft 0.98s both; }
@keyframes la-package-arrow-bend-up-left-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.18% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.45%, 62.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.45% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.55%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-arrow-bend-up-left-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.29% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-arrow-bend-up-left-item {
  0% { opacity: 0; transform: translate(0px, -3.5px); animation-timing-function: steps(1, end); }
  23.47% { opacity: 1; transform: translate(0px, -3.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.82% { opacity: 1; transform: none; animation-timing-function: linear; }
  45.92% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  46.02%, 100% { opacity: 0; transform: translateY(1px) scale(.3); }
}
@keyframes la-package-arrow-bend-up-left-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.92% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.14% { transform: none; animation-timing-function: steps(1, end); }
  72.45% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.67% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-package-arrow-bend-up-left-weight {
  0%, 71.43% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.96%, 89.8% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { stroke-width: 2px; }
}
@keyframes la-package-arrow-bend-up-left-head {
  0%, 45.92% { stroke-dasharray: 1.05 9; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.14% { stroke-dasharray: 0.04 9; stroke-dashoffset: -0.48; opacity: 1; animation-timing-function: steps(1, end); }
  57.24% { stroke-dasharray: 0.04 9; stroke-dashoffset: -0.48; opacity: 0; animation-timing-function: steps(1, end); }
  80.61% { stroke-dasharray: 0.2 9; stroke-dashoffset: -0.4; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.8%, 100% { stroke-dasharray: 1.05 9; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-package-arrow-bend-up-left-shaft {
  0%, 53.06% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.31% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  65.41% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  72.96% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  83.67%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__fx-hole, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__tape, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__fx-item, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__box, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__arrow, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__head, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__shaft { animation: none !important; } }
`

export function PackageArrowBendUpLeftIcon({ size = 24, animate, className, ...props }: PackageArrowBendUpLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-arrow-bend-up-left-top-${uid}`
  const itemId = `la-package-arrow-bend-up-left-item-${uid}`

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
      className={`la-package-arrow-bend-up-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={itemId}>
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-package-arrow-bend-up-left__fx-item" cx="12" cy="7" r="2.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-package-arrow-bend-up-left__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-arrow-bend-up-left__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M12 15.343V12l8.71-5" />
        <path d="M21 15V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4" />
        <path d="M3.29 7 12 12" />
        <path className="la-package-arrow-bend-up-left__tape" pathLength={1} d="m7.5 4.27 9 5.15" />
      </g>
      <g className="la-package-arrow-bend-up-left__arrow">
        <path className="la-package-arrow-bend-up-left__head" pathLength={1} d="m17 22-3-3 3-3" />
        <path className="la-package-arrow-bend-up-left__shaft" pathLength={1} d="M22 22v-1a2 2 0 0 0-2-2h-6" />
      </g>
    </svg>
  )
}

export default PackageArrowBendUpLeftIcon
