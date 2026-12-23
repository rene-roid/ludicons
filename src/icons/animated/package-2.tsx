import type { SVGProps } from 'react'

export interface Package2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taped right round: the tape is pulled on from the lid over the edge and all the way down the front, the parcel is
// tugged down as it is pulled tight, and then the tape runs on out under the bottom and lets the parcel up again.
const css = `
.la-package-2 .la-package-2__fx-strip { opacity: 0; }
.la-package-2:hover .la-package-2__box, .la-package-2.la-on .la-package-2__box { animation: la-package-2-box-act 1s both; }
.la-package-2:hover .la-package-2__fx-strip, .la-package-2.la-on .la-package-2__fx-strip { animation: la-package-2-strip-act 1s both; }
@keyframes la-package-2-box-act {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 16% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: none; animation-timing-function: steps(1, start); }
  35%, 68% { transform: translateY(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-package-2-strip-act {
  0%, 13.9% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35%, 54% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  76% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-package-2 .la-package-2__box, .la-package-2 .la-package-2__fx-strip { animation: none !important; } }
`

export function Package2Icon({ size = 24, animate, className, ...props }: Package2IconProps) {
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
      className={`la-package-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-package-2__box">
        <path d="M12 3v6" />
        <path d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
        <path d="M3.054 9.013h17.893" />
        <path className="la-package-2__fx-strip" pathLength={1} d="M12 9v12" />
      </g>
    </svg>
  )
}

export default Package2Icon
