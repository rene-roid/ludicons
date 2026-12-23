import type { SVGProps } from 'react'

export interface PackageCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed and signed off: the tape is pulled back and pressed down along the lid (shared by package-*), then the tick
// draws its long stroke back and flicks it out, and the parcel is knocked down by it.
const css = `
.la-package-check:hover .la-package-check__tape, .la-package-check.la-on .la-package-check__tape { animation: la-package-check-tape-act 1.1s both; }
.la-package-check:hover .la-package-check__box, .la-package-check.la-on .la-package-check__box { animation: la-package-check-box-act 1.1s both; }
.la-package-check:hover .la-package-check__tick, .la-package-check.la-on .la-package-check__tick { animation: la-package-check-tick-act 1.1s both; }
@keyframes la-package-check-tape-act {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .68; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-package-check-box-act {
  0%, 30% { transform: none; animation-timing-function: steps(1, start); }
  31%, 36% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 60% { transform: none; animation-timing-function: steps(1, start); }
  61%, 68% { transform: translate(-1.6px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-package-check-tick-act {
  0%, 34% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 55% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .47; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-package-check .la-package-check__tape, .la-package-check .la-package-check__box, .la-package-check .la-package-check__tick { animation: none !important; } }
`

export function PackageCheckIcon({ size = 24, animate, className, ...props }: PackageCheckIconProps) {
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
      <g className="la-package-check__box">
        <path d="M12 22V12" />
        <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-check__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <path className="la-package-check__tick" pathLength={1} d="m16 17 2 2 4-4" />
    </svg>
  )
}

export default PackageCheckIcon
