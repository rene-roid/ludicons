import { type SVGProps } from 'react'

export interface FaceSlightlySmilingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pleased: the eyes close into two soft arches as the smile spreads a little wider, and after a moment they open
// again.
const css = `
.la-face-slightly-smiling .la-face-slightly-smiling__fx-arch, .la-face-slightly-smiling .la-face-slightly-smiling__fx-wide { opacity: 0; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__eye, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__eye { animation: la-face-slightly-smiling-eye 0.95s both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__fx-arch, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__fx-arch { animation: la-face-slightly-smiling-fx-arch 0.95s both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__smile, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__smile { animation: la-face-slightly-smiling-smile 0.95s both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__fx-wide, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__fx-wide { animation: la-face-slightly-smiling-fx-wide 0.95s both; }
@keyframes la-face-slightly-smiling-eye {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9.47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 1; animation-timing-function: steps(1, end); }
  9.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 0; animation-timing-function: steps(1, end); }
  77.89% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-face-slightly-smiling-fx-arch {
  0% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; animation-timing-function: steps(1, end); }
  9.47% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.37%, 58.95% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.89% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: steps(1, end); }
  78%, 100% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; }
}
@keyframes la-face-slightly-smiling-smile {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.32% { opacity: 0; animation-timing-function: steps(1, end); }
  90.63%, 100% { opacity: 1; }
}
@keyframes la-face-slightly-smiling-fx-wide {
  0% { opacity: 0; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; animation-timing-function: steps(1, end); }
  6.32% { opacity: 1; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.58%, 58.95% { opacity: 1; stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.53% { opacity: 1; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; animation-timing-function: steps(1, end); }
  90.63%, 100% { opacity: 0; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; }
}
@media (prefers-reduced-motion: reduce) { .la-face-slightly-smiling .la-face-slightly-smiling__eye, .la-face-slightly-smiling .la-face-slightly-smiling__fx-arch, .la-face-slightly-smiling .la-face-slightly-smiling__smile, .la-face-slightly-smiling .la-face-slightly-smiling__fx-wide { animation: none !important; } }
`

export function FaceSlightlySmilingIcon({ size = 24, animate, className, ...props }: FaceSlightlySmilingIconProps) {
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
      className={`la-face-slightly-smiling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-face-slightly-smiling__eye" pathLength={1} d="M15 10V9" />
      <path className="la-face-slightly-smiling__eye" pathLength={1} d="M9 10V9" />
      <path className="la-face-slightly-smiling__fx-arch" pathLength={1} d="M13.1 10.4C14 8.53 16 8.53 16.9 10.4" />
      <path className="la-face-slightly-smiling__fx-arch" pathLength={1} d="M7.1 10.4C8 8.53 10 8.53 10.9 10.4" />
      <path className="la-face-slightly-smiling__smile" d="M16.472 15a6 6 0 0 1-8.943 0" />
      <path className="la-face-slightly-smiling__fx-wide" pathLength={1} d="M17.81 12.5a6 6 0 0 1-11.62 0" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceSlightlySmilingIcon
