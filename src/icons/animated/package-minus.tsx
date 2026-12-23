import type { SVGProps } from 'react'

export interface PackageMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One taken out: the tape is pulled back and pressed down along the lid (shared by package-*), then the minus draws in
// against the frame and jabs back out along its line, shoving the parcel aside.
const css = `
.la-package-minus:hover .la-package-minus__tape, .la-package-minus.la-on .la-package-minus__tape { animation: la-package-minus-tape-act 1.1s both; }
.la-package-minus:hover .la-package-minus__box, .la-package-minus.la-on .la-package-minus__box { animation: la-package-minus-box-act 1.1s both; }
.la-package-minus:hover .la-package-minus__minus, .la-package-minus.la-on .la-package-minus__minus { animation: la-package-minus-minus-act 1.1s both; }
@keyframes la-package-minus-tape-act {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17%, 20% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .68; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-package-minus-box-act {
  0%, 30% { transform: none; animation-timing-function: steps(1, start); }
  31%, 36% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 60% { transform: none; animation-timing-function: steps(1, start); }
  61%, 68% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-package-minus-minus-act {
  0%, 34% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 55% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.62; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 68% { transform: translateX(-2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-package-minus .la-package-minus__tape, .la-package-minus .la-package-minus__box, .la-package-minus .la-package-minus__minus { animation: none !important; } }
`

export function PackageMinusIcon({ size = 24, animate, className, ...props }: PackageMinusIconProps) {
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
      <g className="la-package-minus__box">
        <path d="M12 22V12" />
        <path d="M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955" />
        <path d="M3.29 7 12 12l8.71-5" />
        <path className="la-package-minus__tape" pathLength={1} d="m7.5 4.27 8.997 5.148" />
      </g>
      <path className="la-package-minus__minus" pathLength={1} d="M16 17h6" />
    </svg>
  )
}

export default PackageMinusIcon
