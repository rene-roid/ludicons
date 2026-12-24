import { type SVGProps, useId } from 'react'

export interface PackageXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Handle with care? The x takes a run, leaps up over the box and comes down on it with both feet: squashed flat as a pancake, dust flying
// out on both sides. It stands there for a moment, hops off, and the box pops back up.
// The box is squashed by its path, so the lines keep their weight. The x leaves the frame at the top of its leap on purpose.
const css = `
.la-package-x { overflow: visible; }
.la-package-x .la-package-x__fx-whole, .la-package-x .la-package-x__fx-dust { opacity: 0; }
.la-package-x .la-package-x__x { transform-box: view-box; transform-origin: 19px 17px; }
.la-package-x:hover .la-package-x__knock, .la-package-x.la-on .la-package-x__knock { animation: la-package-x-knock 1.2s both; }
.la-package-x:hover .la-package-x__notched, .la-package-x.la-on .la-package-x__notched { animation: la-package-x-notched 1.2s both; }
.la-package-x:hover .la-package-x__fx-whole, .la-package-x.la-on .la-package-x__fx-whole { animation: la-package-x-whole 1.2s both; }
.la-package-x:hover .la-package-x__seam, .la-package-x.la-on .la-package-x__seam { animation: la-package-x-seam 1.2s both; }
.la-package-x:hover .la-package-x__lid, .la-package-x.la-on .la-package-x__lid { animation: la-package-x-lid 1.2s both; }
.la-package-x:hover .la-package-x__x, .la-package-x.la-on .la-package-x__x { animation: la-package-x-x 1.2s both; }
.la-package-x:hover .la-package-x__fx-dust, .la-package-x.la-on .la-package-x__fx-dust { animation: la-package-x-dust 1.2s both; }
@keyframes la-package-x-knock {
  0%, 37.42% { transform: none; animation-timing-function: steps(1, end); }
  37.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-package-x-notched {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.17% { opacity: 0; animation-timing-function: steps(1, end); }
  77.5%, 100% { opacity: 1; }
}
@keyframes la-package-x-whole {
  0% { opacity: 0; d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'); animation-timing-function: steps(1, end); }
  14.17%, 34.17% { opacity: 1; d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.33%, 63.33% { opacity: 1; d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V15a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 15v1a2 2 0 0 0 1 1.73z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.42% { opacity: 1; d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'); animation-timing-function: steps(1, end); }
  77.5%, 100% { opacity: 0; d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'); }
}
@keyframes la-package-x-seam {
  0%, 34.17% { d: path('M12 22V12'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.33%, 63.33% { d: path('M12 22V19'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.42%, 100% { d: path('M12 22V12'); }
}
@keyframes la-package-x-lid {
  0%, 34.17% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.33%, 63.33% { transform: translateY(7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.42%, 100% { transform: none; }
}
@keyframes la-package-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  19.17% { transform: translate(-2.6px, -14px) rotate(-60deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  27.5% { transform: translate(-7px, -18.6px) rotate(-90deg); animation-timing-function: cubic-bezier(.7, 0, 1, .7); }
  37.5%, 58.33% { transform: translate(-7px, -8.6px) rotate(-90deg); animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  67.5% { transform: translate(-3.5px, -14px) rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80%, 100% { transform: none; }
}
@keyframes la-package-x-dust {
  0% { opacity: 0; stroke-dasharray: .5 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: .5 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.5% { opacity: 1; stroke-dasharray: .5 3; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  56.75%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-package-x .la-package-x__knock, .la-package-x .la-package-x__notched, .la-package-x .la-package-x__fx-whole, .la-package-x .la-package-x__seam, .la-package-x .la-package-x__lid, .la-package-x .la-package-x__x, .la-package-x .la-package-x__fx-dust { animation: none !important; } }
`

export function PackageXIcon({ size = 24, animate, className, ...props }: PackageXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-package-x-halo-${uid}`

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
        <mask id={haloId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="white" stroke="none" />
          <path className="la-package-x__x" d="m16.5 14.5 5 5M16.5 19.5l5-5" stroke="black" strokeWidth={4.6} />
        </mask>
      </defs>
      <g className="la-package-x__knock">
        <g mask={`url(#${haloId})`}>
          <path className="la-package-x__notched" d="M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074" />
          <path className="la-package-x__fx-whole" d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
          <path className="la-package-x__seam" d="M12 22V12" />
          <g className="la-package-x__lid">
            <path d="M3.29 7 12 12l8.71-5" />
            <path d="m7.5 4.27 8.997 5.148" />
          </g>
        </g>
      </g>
      <g className="la-package-x__x">
        <path d="m16.5 14.5 5 5" />
        <path d="m16.5 19.5 5-5" />
      </g>
      <path className="la-package-x__fx-dust" pathLength={1} d="M2.5 12.5-.5 10.5" />
      <path className="la-package-x__fx-dust" pathLength={1} d="M21.5 12.5 24.5 10.5" />
    </svg>
  )
}

export default PackageXIcon
