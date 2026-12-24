import { type SVGProps, useId } from 'react'

export interface PackageCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed: the lid slides open and in it all goes, a ball, a star and a heart, one after the other; the lid is shut, the tape runs over it,
// and the tick is flicked: all there.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*). The things fall in from above the frame on purpose.
const css = `
.la-package-check { overflow: visible; }
.la-package-check .la-package-check__fx-hole { opacity: 0; }
.la-package-check .la-package-check__fx-ball, .la-package-check .la-package-check__fx-star, .la-package-check .la-package-check__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-package-check:hover .la-package-check__fx-hole, .la-package-check.la-on .la-package-check__fx-hole { animation: la-package-check-hole 1.17s both; }
.la-package-check:hover .la-package-check__tape, .la-package-check.la-on .la-package-check__tape { animation: la-package-check-tape 1.17s both; }
.la-package-check:hover .la-package-check__fx-ball, .la-package-check.la-on .la-package-check__fx-ball { animation: la-package-check-ball 1.17s both; }
.la-package-check:hover .la-package-check__fx-star, .la-package-check.la-on .la-package-check__fx-star { animation: la-package-check-star 1.17s both; }
.la-package-check:hover .la-package-check__fx-heart, .la-package-check.la-on .la-package-check__fx-heart { animation: la-package-check-heart 1.17s both; }
.la-package-check:hover .la-package-check__box, .la-package-check.la-on .la-package-check__box { animation: la-package-check-box 1.17s both; }
.la-package-check:hover .la-package-check__tick, .la-package-check.la-on .la-package-check__tick { animation: la-package-check-tick 1.17s both; }
@keyframes la-package-check-hole {
  0% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  6.84% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.24%, 65.81% { opacity: 1; d: path('M12 2 20.7 7 12 12 3.3 7z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.5% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  73.59%, 100% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); }
}
@keyframes la-package-check-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6.84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6.92% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  73.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.62%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-check-ball {
  0% { opacity: 0; transform: translate(11.6px, -5px); animation-timing-function: steps(1, end); }
  17.95% { opacity: 1; transform: translate(11.6px, -5px); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  34.19% { opacity: 1; transform: translate(11.6px, 14px); animation-timing-function: steps(1, end); }
  34.27%, 100% { opacity: 0; transform: translate(11.6px, 14px); }
}
@keyframes la-package-check-star {
  0% { opacity: 0; transform: translate(12.4px, -5px) rotate(-60deg); animation-timing-function: steps(1, end); }
  34.19% { opacity: 1; transform: translate(12.4px, -5px) rotate(-60deg); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  50.43% { opacity: 1; transform: translate(12.4px, 14px); animation-timing-function: steps(1, end); }
  50.51%, 100% { opacity: 0; transform: translate(12.4px, 14px); }
}
@keyframes la-package-check-heart {
  0% { opacity: 0; transform: translate(12px, -5px) rotate(-20deg); animation-timing-function: steps(1, end); }
  50.43% { opacity: 1; transform: translate(12px, -5px) rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, 1, .8); }
  66.67% { opacity: 1; transform: translate(12px, 14px); animation-timing-function: steps(1, end); }
  66.75%, 100% { opacity: 0; transform: translate(12px, 14px); }
}
@keyframes la-package-check-box {
  0%, 34.1% { transform: none; animation-timing-function: steps(1, end); }
  34.19% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.01%, 50.34% { transform: none; animation-timing-function: steps(1, end); }
  50.43% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.25%, 66.58% { transform: none; animation-timing-function: steps(1, end); }
  66.67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.49%, 100% { transform: none; }
}
@keyframes la-package-check-tick {
  0%, 59.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.21% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.18%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-package-check .la-package-check__fx-hole, .la-package-check .la-package-check__tape, .la-package-check .la-package-check__fx-ball, .la-package-check .la-package-check__fx-star, .la-package-check .la-package-check__fx-heart, .la-package-check .la-package-check__box, .la-package-check .la-package-check__tick { animation: none !important; } }
`

export function PackageCheckIcon({ size = 24, animate, className, ...props }: PackageCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-package-check-above-${uid}`
  const haloId = `la-package-check-halo-${uid}`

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
        <clipPath id={aboveId}>
          <path d="M-6-14h36V7h-9.3L12 12 3.3 7H-6z" />
        </clipPath>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g clipPath={`url(#${aboveId})`}>
            <path className="la-package-check__fx-ball" fill="black" stroke="black" strokeWidth={2.6} d="M0-2.7a2.7 2.7 0 0 1 0 5.4a2.7 2.7 0 0 1 0-5.4z" />
            <path className="la-package-check__fx-star" fill="black" stroke="black" strokeWidth={2.6} d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
            <path className="la-package-check__fx-heart" fill="black" stroke="black" strokeWidth={2.6} d="M0 3.2C-1.3 2-3.2.7-3.2-1A1.75 1.75 0 0 1 0-1.9 1.75 1.75 0 0 1 3.2-1C3.2.7 1.3 2 0 3.2z" />
          </g>
        </mask>
      </defs>
      <g className="la-package-check__box">
        <g mask={`url(#${haloId})`}>
          <path className="la-package-check__fx-hole" fill="currentColor" stroke="none" d="M12 2 20.7 7 12 12 3.3 7z" />
          <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />
          <path className="la-package-check__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
        </g>
        <path d="M12 22V12" />
        <path d="M3.29 7 12 12l8.71-5" />
      </g>
      <g clipPath={`url(#${aboveId})`}>
        <path className="la-package-check__fx-ball" fill="currentColor" stroke="none" d="M0-2.7a2.7 2.7 0 0 1 0 5.4a2.7 2.7 0 0 1 0-5.4z" />
        <path className="la-package-check__fx-star" fill="currentColor" stroke="none" d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
        <path className="la-package-check__fx-heart" fill="currentColor" stroke="none" d="M0 3.2C-1.3 2-3.2.7-3.2-1A1.75 1.75 0 0 1 0-1.9 1.75 1.75 0 0 1 3.2-1C3.2.7 1.3 2 0 3.2z" />
      </g>
      <path className="la-package-check__tick" pathLength={1} d="m16 17 2 2 4-4" />
    </svg>
  )
}

export default PackageCheckIcon
