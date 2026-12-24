import { type SVGProps, useId } from 'react'

export interface PackageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flat-pack: the tape comes off and the box falls flat on the floor, a sheet of cardboard; it is folded up again into a box, the tape
// is run over it, and its faces are slapped solid, left, right and top: packed and ready to go. Then the ink is gone again.
// The box folds by its path, so the lines keep their weight; the edges and the tape are cut out of the solid faces.
const css = `
.la-package .la-package__fx-left, .la-package .la-package__fx-right, .la-package .la-package__fx-top { opacity: 0; }
.la-package:hover .la-package__box, .la-package.la-on .la-package__box { animation: la-package-box 1.35s both; }
.la-package:hover .la-package__seam, .la-package.la-on .la-package__seam { animation: la-package-seam 1.35s both; }
.la-package:hover .la-package__lid, .la-package.la-on .la-package__lid { animation: la-package-lid 1.35s both; }
.la-package:hover .la-package__tape, .la-package.la-on .la-package__tape { animation: la-package-tape 1.35s both; }
.la-package:hover .la-package__knock, .la-package.la-on .la-package__knock { animation: la-package-knock 1.35s both; }
.la-package:hover .la-package__edges, .la-package.la-on .la-package__edges { animation: la-package-edges 1.35s both; }
.la-package:hover .la-package__fx-left, .la-package.la-on .la-package__fx-left { animation: la-package-left 1.35s both; }
.la-package:hover .la-package__fx-right, .la-package.la-on .la-package__fx-right { animation: la-package-right 1.35s both; }
.la-package:hover .la-package__fx-top, .la-package.la-on .la-package__fx-top { animation: la-package-top 1.35s both; }
@keyframes la-package-box {
  0%, 8.15% { d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 27.41% { d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V15a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 15v1a2 2 0 0 0 1 1.73z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { d: path('M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'); }
}
@keyframes la-package-seam {
  0%, 8.15% { d: path('M12 22V12'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 27.41% { d: path('M12 22V19'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { d: path('M12 22V12'); }
}
@keyframes la-package-lid {
  0%, 8.15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 27.41% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-package-tape {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  8.22% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.63%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-knock {
  0%, 19.93% { transform: none; animation-timing-function: steps(1, end); }
  20% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.11%, 47.33% { transform: none; animation-timing-function: steps(1, end); }
  47.41% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.52%, 100% { transform: none; }
}
@keyframes la-package-edges {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  60.74% { opacity: 0; animation-timing-function: steps(1, end); }
  82.22%, 100% { opacity: 1; }
}
@keyframes la-package-left {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; animation-timing-function: steps(1, end); }
  82.22%, 100% { opacity: 0; }
}
@keyframes la-package-right {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.04% { opacity: 1; animation-timing-function: steps(1, end); }
  82.22%, 100% { opacity: 0; }
}
@keyframes la-package-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  60.74% { opacity: 1; animation-timing-function: steps(1, end); }
  82.22%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-package .la-package__box, .la-package .la-package__seam, .la-package .la-package__lid, .la-package .la-package__tape, .la-package .la-package__knock, .la-package .la-package__edges, .la-package .la-package__fx-left, .la-package .la-package__fx-right, .la-package .la-package__fx-top { animation: none !important; } }
`

export function PackageIcon({ size = 24, animate, className, ...props }: PackageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const edgesId = `la-package-edges-${uid}`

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
      className={`la-package${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={edgesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M3.29 7 12 12l8.71-5M12 21V12M7.5 4.27l9 5.15" stroke="black" strokeWidth={1.6} />
        </mask>
      </defs>
      <g className="la-package__knock">
        <path className="la-package__box" d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <g className="la-package__edges">
          <path className="la-package__seam" d="M12 22V12" />
          <g className="la-package__lid">
            <polyline points="3.29 7 12 12 20.71 7" />
            <path className="la-package__tape" pathLength={1} d="m7.5 4.27 9 5.15" />
          </g>
        </g>
        <g mask={`url(#${edgesId})`} fill="currentColor" stroke="none">
          <path className="la-package__fx-left" d="M3 6.9 12 12v10L3 17z" />
          <path className="la-package__fx-right" d="M21 6.9 12 12v10l9-5z" />
          <path className="la-package__fx-top" d="M12 1.9 21 7l-9 5-9-5z" />
        </g>
      </g>
    </svg>
  )
}

export default PackageIcon
