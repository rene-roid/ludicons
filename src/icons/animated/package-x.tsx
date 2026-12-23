import type { SVGProps } from 'react'

export interface PackageXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the tape is pulled back and pressed down along the lid (shared by package-*), then the cross is lifted off,
// tilting, and slammed back on, and the parcel is knocked away from it.
const css = `
.la-package-x .la-package-x__cross { transform-box: view-box; transform-origin: 19px 17px; }
.la-package-x:hover .la-package-x__tape, .la-package-x.la-on .la-package-x__tape { animation: la-package-x-tape-act 1.1s both; }
.la-package-x:hover .la-package-x__box, .la-package-x.la-on .la-package-x__box { animation: la-package-x-box-act 1.1s both; }
.la-package-x:hover .la-package-x__cross, .la-package-x.la-on .la-package-x__cross { animation: la-package-x-cross-act 1.1s both; }
@keyframes la-package-x-tape-act {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .68; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-package-x-box-act {
  0%, 30% { transform: none; animation-timing-function: steps(1, start); }
  31%, 36% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 60% { transform: none; animation-timing-function: steps(1, start); }
  61%, 68% { transform: translate(-1.6px, -1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-package-x-cross-act {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 53% { transform: translate(.6px, -1.6px) rotate(-22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-x .la-package-x__tape, .la-package-x .la-package-x__box, .la-package-x .la-package-x__cross { animation: none !important; } }
`

export function PackageXIcon({ size = 24, animate, className, ...props }: PackageXIconProps) {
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
      <g className="la-package-x__box">
        <path d="M12 22V12" />
        <path d="M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-x__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <g className="la-package-x__cross">
        <path d="m16.5 14.5 5 5" />
        <path d="m16.5 19.5 5-5" />
      </g>
    </svg>
  )
}

export default PackageXIcon
