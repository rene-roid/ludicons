import { type SVGProps, useId } from 'react'

export interface PackagePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more thing: the lid slides open, the plus crouches, leaps right over the edge in a somersault and drops into the box itself; the lid
// is shut on it, the box takes the weight, and a new plus pops up in its place.
// The lid slides open on the dark inside and the tape comes off with it (shared by package-*). The plus leaves the frame at the top of its leap on purpose.
const css = `
.la-package-plus { overflow: visible; }
.la-package-plus .la-package-plus__fx-hole, .la-package-plus .la-package-plus__fx-whole { opacity: 0; }
.la-package-plus .la-package-plus__plus { transform-box: view-box; transform-origin: 19px 17px; }
.la-package-plus:hover .la-package-plus__fx-hole, .la-package-plus.la-on .la-package-plus__fx-hole { animation: la-package-plus-hole 1.25s both; }
.la-package-plus:hover .la-package-plus__tape, .la-package-plus.la-on .la-package-plus__tape { animation: la-package-plus-tape 1.25s both; }
.la-package-plus:hover .la-package-plus__box, .la-package-plus.la-on .la-package-plus__box { animation: la-package-plus-box 1.25s both; }
.la-package-plus:hover .la-package-plus__notched, .la-package-plus.la-on .la-package-plus__notched { animation: la-package-plus-notched 1.25s both; }
.la-package-plus:hover .la-package-plus__fx-whole, .la-package-plus.la-on .la-package-plus__fx-whole { animation: la-package-plus-whole 1.25s both; }
.la-package-plus:hover .la-package-plus__plus, .la-package-plus.la-on .la-package-plus__plus { animation: la-package-plus-plus 1.25s both; }
@keyframes la-package-plus-hole {
  0% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  6.4% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2%, 56% { opacity: 1; d: path('M12 2 20.7 7 12 12 3.3 7z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.2% { opacity: 1; d: path('M12 2 20.7 7 20.7 7 12 2z'); animation-timing-function: steps(1, end); }
  63.28%, 100% { opacity: 0; d: path('M12 2 20.7 7 20.7 7 12 2z'); }
}
@keyframes la-package-plus-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  63.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.6%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-plus-box {
  0%, 49.52% { transform: none; animation-timing-function: steps(1, end); }
  49.6% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.6%, 100% { transform: none; }
}
@keyframes la-package-plus-notched {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  23.2% { opacity: 0; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; }
}
@keyframes la-package-plus-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.2% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@keyframes la-package-plus-plus {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4% { opacity: 1; transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  26.4% { opacity: 1; transform: translate(-.6px, -11px) rotate(-60deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  34.4% { opacity: 1; transform: translate(-3.6px, -18px) rotate(-110deg); animation-timing-function: cubic-bezier(.4, 0, .7, .6); }
  42.4% { opacity: 1; transform: translate(-6.6px, -13px) rotate(-150deg); animation-timing-function: linear; }
  48.8% { opacity: 1; transform: translate(-7px, -3px) rotate(-180deg); animation-timing-function: steps(1, end); }
  48.88% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.8%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-plus .la-package-plus__fx-hole, .la-package-plus .la-package-plus__tape, .la-package-plus .la-package-plus__box, .la-package-plus .la-package-plus__notched, .la-package-plus .la-package-plus__fx-whole, .la-package-plus .la-package-plus__plus { animation: none !important; } }
`

export function PackagePlusIcon({ size = 24, animate, className, ...props }: PackagePlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lipId = `la-package-plus-lip-${uid}`
  const haloId = `la-package-plus-halo-${uid}`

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
        <clipPath id={lipId}>
          <path d="M-6-14h36v40H15V10.3L12 12 3.3 7H-6z" />
        </clipPath>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <g clipPath={`url(#${lipId})`}>
            <path className="la-package-plus__plus" d="M16 17h6M19 14v6" stroke="black" strokeWidth={4.6} />
          </g>
        </mask>
      </defs>
      <g className="la-package-plus__box">
        <g mask={`url(#${haloId})`}>
          <path className="la-package-plus__fx-hole" fill="currentColor" stroke="none" d="M12 2 20.7 7 12 12 3.3 7z" />
          <path className="la-package-plus__notched" d="M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
          <path className="la-package-plus__fx-whole" d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
          <path className="la-package-plus__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
        </g>
        <path d="M12 22V12" />
        <path d="M3.29 7 12 12l8.71-5" />
      </g>
      <g clipPath={`url(#${lipId})`}>
        <g className="la-package-plus__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
      </g>
    </svg>
  )
}

export default PackagePlusIcon
