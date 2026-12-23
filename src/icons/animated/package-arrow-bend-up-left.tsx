import type { SVGProps } from 'react'

export interface PackageArrowBendUpLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Return to sender: the arrow draws its head back down its bent tail, then shoots out to the left and hits the parcel,
// which is knocked round and away the way it came, and both ease home.
const css = `
.la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__head, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__head { animation: la-package-arrow-bend-up-left-head-act 1s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__shaft, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__shaft { animation: la-package-arrow-bend-up-left-shaft-act 1s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__arrow, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__arrow { animation: la-package-arrow-bend-up-left-arrow-act 1s both; }
.la-package-arrow-bend-up-left:hover .la-package-arrow-bend-up-left__box, .la-package-arrow-bend-up-left.la-on .la-package-arrow-bend-up-left__box { animation: la-package-arrow-bend-up-left-box-act 1s both; }
@keyframes la-package-arrow-bend-up-left-head-act {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 34% { transform: translateX(2.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { transform: none; }
}
@keyframes la-package-arrow-bend-up-left-shaft-act {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  27%, 34% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .277; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-package-arrow-bend-up-left-arrow-act {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 57% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-package-arrow-bend-up-left-box-act {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 60% { transform: translateX(-1px) rotate(-12deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__head, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__shaft, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__arrow, .la-package-arrow-bend-up-left .la-package-arrow-bend-up-left__box { animation: none !important; } }
`

export function PackageArrowBendUpLeftIcon({ size = 24, animate, className, ...props }: PackageArrowBendUpLeftIconProps) {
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
      className={`la-package-arrow-bend-up-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-package-arrow-bend-up-left__box">
        <path d="M12 15.343V12l8.71-5" />
        <path d="M21 15V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4" />
        <path d="M3.29 7 12 12" />
        <path d="m7.5 4.27 9 5.15" />
      </g>
      <g className="la-package-arrow-bend-up-left__arrow">
        <path className="la-package-arrow-bend-up-left__head" d="m17 22-3-3 3-3" />
        <path className="la-package-arrow-bend-up-left__shaft" pathLength={1} d="M22 22v-1a2 2 0 0 0-2-2h-6" />
      </g>
    </svg>
  )
}

export default PackageArrowBendUpLeftIcon
