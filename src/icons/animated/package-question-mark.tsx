import { type SVGProps, useId } from 'react'

export interface PackageQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in it? The lid slides open and a question mark looks up out of the dark, white on black, while the one outside tilts its
// head at it; it sinks back and the lid is shut.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*).
const css = `
.la-package-question-mark .la-package-question-mark__fx-item, .la-package-question-mark .la-package-question-mark__fx-hole { opacity: 0; }
.la-package-question-mark .la-package-question-mark__fx-item { transform-box: view-box; transform-origin: 12px 7px; }
.la-package-question-mark .la-package-question-mark__mark { transform-box: view-box; transform-origin: 19px 22px; }
.la-package-question-mark:hover .la-package-question-mark__fx-hole, .la-package-question-mark.la-on .la-package-question-mark__fx-hole { animation: la-package-question-mark-hole 0.98s both; }
.la-package-question-mark:hover .la-package-question-mark__tape, .la-package-question-mark.la-on .la-package-question-mark__tape { animation: la-package-question-mark-tape 0.98s both; }
.la-package-question-mark:hover .la-package-question-mark__fx-item, .la-package-question-mark.la-on .la-package-question-mark__fx-item { animation: la-package-question-mark-item 0.98s both; }
.la-package-question-mark:hover .la-package-question-mark__box, .la-package-question-mark.la-on .la-package-question-mark__box { animation: la-package-question-mark-box 0.98s both; }
.la-package-question-mark:hover .la-package-question-mark__mark, .la-package-question-mark.la-on .la-package-question-mark__mark { animation: la-package-question-mark-mark 0.98s both; }
@keyframes la-package-question-mark-hole {
  0% { opacity: 0; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  9.184% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.449%, 62.245% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.449% { opacity: 1; transform: translate(8.7px, -5px); animation-timing-function: steps(1, end); }
  72.551%, 100% { opacity: 0; transform: translate(8.7px, -5px); }
}
@keyframes la-package-question-mark-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.184% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  9.286% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  72.449% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.755%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-question-mark-item {
  0% { opacity: 0; transform: translateY(1px) scale(.2); animation-timing-function: steps(1, end); }
  22.449% { opacity: 1; transform: translateY(1px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.735%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.224% { opacity: 1; transform: translateY(1px) scale(.2); animation-timing-function: steps(1, end); }
  61.327%, 100% { opacity: 0; transform: none; }
}
@keyframes la-package-question-mark-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  72.449% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.673% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-package-question-mark-mark {
  0%, 20.408% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.694%, 53.061% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.551%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-question-mark .la-package-question-mark__fx-hole, .la-package-question-mark .la-package-question-mark__tape, .la-package-question-mark .la-package-question-mark__fx-item, .la-package-question-mark .la-package-question-mark__box, .la-package-question-mark .la-package-question-mark__mark { animation: none !important; } }
`

export function PackageQuestionMarkIcon({ size = 24, animate, className, ...props }: PackageQuestionMarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-package-question-mark-top-${uid}`
  const itemId = `la-package-question-mark-item-${uid}`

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
      className={`la-package-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="m12 2 8.7 5L12 12 3.3 7z" />
        </clipPath>
        <mask id={itemId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-package-question-mark__fx-item" stroke="#000" strokeWidth={1.9} d="M10.6 5.1a1.7 1.7 0 0 1 3.1.9c0 1-1.7 1.1-1.7 1.9M12 10.1h.01" />
        </mask>
      </defs>
      <g className="la-package-question-mark__box">
        <g clipPath={`url(#${topId})`}>
          <g mask={`url(#${itemId})`}>
            <path className="la-package-question-mark__fx-hole" fill="currentColor" stroke="none" d="m12 2 8.7 5L12 12 3.3 7z" />
          </g>
        </g>
        <path d="M12 22V12l8.71-5" />
        <path d="M21 10.342V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2.33-1.332" />
        <path d="M3.29 7 12 12" />
        <path className="la-package-question-mark__tape" pathLength={1} d="m7.5 4.27 9 5.15" />
      </g>
      <g className="la-package-question-mark__mark">
        <path d="M19 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
        <path d="M19 22h.01" />
      </g>
    </svg>
  )
}

export default PackageQuestionMarkIcon
