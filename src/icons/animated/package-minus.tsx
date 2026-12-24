import { type SVGProps, useId } from 'react'

export interface PackageMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Take it out: the lid slides open, the minus jabs the box in the side and a ball shoots out of the top; it jabs again and a star goes the
// same way; then there is nothing left in it, and the lid is shut.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*). The things fly out of the frame on purpose.
const css = `
.la-package-minus { overflow: visible; }
.la-package-minus .la-package-minus__fx-hole { opacity: 0; }
.la-package-minus .la-package-minus__fx-ball, .la-package-minus .la-package-minus__fx-star { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-package-minus:hover .la-package-minus__fx-hole, .la-package-minus.la-on .la-package-minus__fx-hole { animation: la-package-minus-hole 1.3s both; }
.la-package-minus:hover .la-package-minus__tape, .la-package-minus.la-on .la-package-minus__tape { animation: la-package-minus-tape 1.3s both; }
.la-package-minus:hover .la-package-minus__minus, .la-package-minus.la-on .la-package-minus__minus { animation: la-package-minus-minus 1.3s both; }
.la-package-minus:hover .la-package-minus__box, .la-package-minus.la-on .la-package-minus__box { animation: la-package-minus-box 1.3s both; }
.la-package-minus:hover .la-package-minus__fx-ball, .la-package-minus.la-on .la-package-minus__fx-ball { animation: la-package-minus-ball 1.3s both; }
.la-package-minus:hover .la-package-minus__fx-star, .la-package-minus.la-on .la-package-minus__fx-star { animation: la-package-minus-star 1.3s both; }
@keyframes la-package-minus-hole {
  0% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  6.15% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62%, 73.08% { opacity: 1; d: path('M12 2 20.7 7 12 12 3.3 7z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); }
}
@keyframes la-package-minus-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6.23% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-minus-minus {
  0%, 16.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.31% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.38% { transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.92%, 40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.38% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.46% { transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-package-minus-box {
  0%, 25.31% { transform: none; animation-timing-function: steps(1, end); }
  25.38% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 48.38% { transform: none; animation-timing-function: steps(1, end); }
  48.46% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.23%, 79.92% { transform: none; animation-timing-function: steps(1, end); }
  80% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.77%, 100% { transform: none; }
}
@keyframes la-package-minus-ball {
  0% { opacity: 0; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: linear; }
  35.38% { opacity: 1; transform: translate(9.6px, 2px); animation-timing-function: cubic-bezier(.1, .6, .5, 1); }
  48.46% { opacity: 1; transform: translate(6px, -6px) scale(0.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.38% { opacity: 1; transform: translate(5.4px, -7px) scale(0.1); animation-timing-function: steps(1, end); }
  55.46%, 100% { opacity: 0; transform: translate(12px, 13px); }
}
@keyframes la-package-minus-star {
  0% { opacity: 0; transform: translate(12px, 13px); animation-timing-function: steps(1, end); }
  48.46% { opacity: 1; transform: translate(12px, 13px); animation-timing-function: linear; }
  58.46% { opacity: 1; transform: translate(14.4px, 2px) rotate(90.0deg); animation-timing-function: cubic-bezier(.1, .6, .5, 1); }
  71.54% { opacity: 1; transform: translate(18px, -6px) rotate(150deg) scale(0.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.46% { opacity: 1; transform: translate(18.6px, -7px) rotate(150deg) scale(0.1); animation-timing-function: steps(1, end); }
  78.54%, 100% { opacity: 0; transform: translate(12px, 13px); }
}
@media (prefers-reduced-motion: reduce) { .la-package-minus .la-package-minus__fx-hole, .la-package-minus .la-package-minus__tape, .la-package-minus .la-package-minus__minus, .la-package-minus .la-package-minus__box, .la-package-minus .la-package-minus__fx-ball, .la-package-minus .la-package-minus__fx-star { animation: none !important; } }
`

export function PackageMinusIcon({ size = 24, animate, className, ...props }: PackageMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-package-minus-above-${uid}`
  const haloId = `la-package-minus-halo-${uid}`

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
        <clipPath id={aboveId}>
          <path d="M-6-14h36V7h-9.3L12 12 3.3 7H-6z" />
        </clipPath>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g clipPath={`url(#${aboveId})`}>
            <path className="la-package-minus__fx-ball" fill="black" stroke="black" strokeWidth={2.6} d="M0-2.7a2.7 2.7 0 0 1 0 5.4a2.7 2.7 0 0 1 0-5.4z" />
            <path className="la-package-minus__fx-star" fill="black" stroke="black" strokeWidth={2.6} d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
          </g>
        </mask>
      </defs>
      <g className="la-package-minus__box">
        <g mask={`url(#${haloId})`}>
          <path className="la-package-minus__fx-hole" fill="currentColor" stroke="none" d="M12 2 20.7 7 12 12 3.3 7z" />
          <path d="M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
          <path className="la-package-minus__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
        </g>
        <path d="M12 22V12" />
        <path d="M3.29 7 12 12l8.71-5" />
      </g>
      <g clipPath={`url(#${aboveId})`}>
        <path className="la-package-minus__fx-ball" fill="currentColor" stroke="none" d="M0-2.7a2.7 2.7 0 0 1 0 5.4a2.7 2.7 0 0 1 0-5.4z" />
        <path className="la-package-minus__fx-star" fill="currentColor" stroke="none" d="M0-3.2 1-1 3.3-.8 1.6.8 2.1 3.1 0 1.8-2.1 3.1-1.6.8-3.3-.8-1-1z" />
      </g>
      <path className="la-package-minus__minus" d="M16 17h6" />
    </svg>
  )
}

export default PackageMinusIcon
