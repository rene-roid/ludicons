import { type SVGProps, useId } from 'react'

export interface PackageQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in it? The lid slides open, the question mark knocks at the box from below and a star jumps up out of it, hangs in the air and is
// gone again; it knocks once more, and this time it is a heart. So which is it? The lid is shut again.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*). The things jump over the edge of the frame on purpose.
const css = `
.la-package-question-mark { overflow: visible; }
.la-package-question-mark .la-package-question-mark__fx-hole { opacity: 0; }
.la-package-question-mark .la-package-question-mark__fx-star, .la-package-question-mark .la-package-question-mark__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-package-question-mark:hover .la-package-question-mark__fx-hole, .la-package-question-mark.la-on .la-package-question-mark__fx-hole { animation: la-package-question-mark-hole 1.35s both; }
.la-package-question-mark:hover .la-package-question-mark__tape, .la-package-question-mark.la-on .la-package-question-mark__tape { animation: la-package-question-mark-tape 1.35s both; }
.la-package-question-mark:hover .la-package-question-mark__mark, .la-package-question-mark.la-on .la-package-question-mark__mark { animation: la-package-question-mark-mark 1.35s both; }
.la-package-question-mark:hover .la-package-question-mark__box, .la-package-question-mark.la-on .la-package-question-mark__box { animation: la-package-question-mark-box 1.35s both; }
.la-package-question-mark:hover .la-package-question-mark__fx-star, .la-package-question-mark.la-on .la-package-question-mark__fx-star { animation: la-package-question-mark-star 1.35s both; }
.la-package-question-mark:hover .la-package-question-mark__fx-heart, .la-package-question-mark.la-on .la-package-question-mark__fx-heart { animation: la-package-question-mark-heart 1.35s both; }
@keyframes la-package-question-mark-hole {
  0% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  5.93% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.07%, 75.56% { opacity: 1; d: path('M12 2 20.7 7 12 12 3.3 7z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.22% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  82.3%, 100% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); }
}
@keyframes la-package-question-mark-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5.93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  82.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.85%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-question-mark-mark {
  0%, 14.81% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.7% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 45.19% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.63% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.07% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.7%, 100% { transform: none; }
}
@keyframes la-package-question-mark-box {
  0%, 23.63% { transform: none; animation-timing-function: steps(1, end); }
  23.7% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 54% { transform: none; animation-timing-function: steps(1, end); }
  54.07% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.7%, 82.15% { transform: none; animation-timing-function: steps(1, end); }
  82.22% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.85%, 100% { transform: none; }
}
@keyframes la-package-question-mark-star {
  0% { opacity: 0; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  23.7% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  34.81%, 40.74% { opacity: 1; transform: translate(12px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.37% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  50.44%, 100% { opacity: 0; transform: translate(12px, 13px); }
}
@keyframes la-package-question-mark-heart {
  0% { opacity: 0; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  54.07% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  65.19%, 71.11% { opacity: 1; transform: translate(12px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.74% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  80.81%, 100% { opacity: 0; transform: translate(12px, 13px); }
}
@media (prefers-reduced-motion: reduce) { .la-package-question-mark .la-package-question-mark__fx-hole, .la-package-question-mark .la-package-question-mark__tape, .la-package-question-mark .la-package-question-mark__mark, .la-package-question-mark .la-package-question-mark__box, .la-package-question-mark .la-package-question-mark__fx-star, .la-package-question-mark .la-package-question-mark__fx-heart { animation: none !important; } }
`

export function PackageQuestionMarkIcon({ size = 24, animate, className, ...props }: PackageQuestionMarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-package-question-mark-above-${uid}`
  const haloId = `la-package-question-mark-halo-${uid}`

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
        <clipPath id={aboveId}>
          <path d="M-6-14h36V7h-9.3L12 12 3.3 7H-6z" />
        </clipPath>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g clipPath={`url(#${aboveId})`}>
            <path className="la-package-question-mark__fx-star" fill="black" stroke="black" strokeWidth={2.6} d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
            <path className="la-package-question-mark__fx-heart" fill="black" stroke="black" strokeWidth={2.6} d="M0 3.2C-1.3 2-3.2.7-3.2-1A1.75 1.75 0 0 1 0-1.9 1.75 1.75 0 0 1 3.2-1C3.2.7 1.3 2 0 3.2z" />
          </g>
        </mask>
      </defs>
      <g className="la-package-question-mark__box">
        <g mask={`url(#${haloId})`}>
          <path className="la-package-question-mark__fx-hole" fill="currentColor" stroke="none" d="M12 2 20.7 7 12 12 3.3 7z" />
          <path d="M21 10.342V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2.33-1.332" />
          <path className="la-package-question-mark__tape" pathLength={1} d="m7.5 4.27 9 5.15" />
        </g>
        <path d="M12 22V12l8.71-5" />
        <path d="M3.29 7 12 12" />
      </g>
      <g clipPath={`url(#${aboveId})`}>
        <path className="la-package-question-mark__fx-star" fill="currentColor" stroke="none" d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
        <path className="la-package-question-mark__fx-heart" fill="currentColor" stroke="none" d="M0 3.2C-1.3 2-3.2.7-3.2-1A1.75 1.75 0 0 1 0-1.9 1.75 1.75 0 0 1 3.2-1C3.2.7 1.3 2 0 3.2z" />
      </g>
      <g className="la-package-question-mark__mark">
        <path d="M19 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
        <path d="M19 22h.01" />
      </g>
    </svg>
  )
}

export default PackageQuestionMarkIcon
