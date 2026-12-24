import { type SVGProps } from 'react'

export interface FaceSlightlySmilingPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add a reaction: the plus makes a quarter turn, and as it settles the eyes close into two soft arches and the smile
// spreads wider, then the face relaxes again.
const css = `
.la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-arch, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-wide { opacity: 0; }
.la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__plus { transform-box: view-box; transform-origin: 19px 5px; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__plus, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__plus { animation: la-face-slightly-smiling-plus-plus 1.05s both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__eye, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__eye { animation: la-face-slightly-smiling-plus-eye 1.05s both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__fx-arch, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__fx-arch { animation: la-face-slightly-smiling-plus-fx-arch 1.05s both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__smile, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__smile { animation: la-face-slightly-smiling-plus-smile 1.05s both; }
.la-face-slightly-smiling-plus:hover .la-face-slightly-smiling-plus__fx-wide, .la-face-slightly-smiling-plus.la-on .la-face-slightly-smiling-plus__fx-wide { animation: la-face-slightly-smiling-plus-fx-wide 1.05s both; }
@keyframes la-face-slightly-smiling-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.29%, 99.9% { transform: rotate(90deg); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-face-slightly-smiling-plus-eye {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  21.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 1; animation-timing-function: steps(1, end); }
  22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 0; animation-timing-function: steps(1, end); }
  80.95% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-face-slightly-smiling-plus-fx-arch {
  0% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; animation-timing-function: steps(1, end); }
  21.9% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.1%, 62.86% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.95% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: steps(1, end); }
  81.05%, 100% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; }
}
@keyframes la-face-slightly-smiling-plus-smile {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 1; }
}
@keyframes la-face-slightly-smiling-plus-fx-wide {
  0% { opacity: 0; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; animation-timing-function: steps(1, end); }
  18.1% { opacity: 1; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95%, 62.86% { opacity: 1; stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 0; stroke-dasharray: 0.6381 2.1; stroke-dashoffset: -0.1809; }
}
@media (prefers-reduced-motion: reduce) { .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__plus, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__eye, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-arch, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__smile, .la-face-slightly-smiling-plus .la-face-slightly-smiling-plus__fx-wide { animation: none !important; } }
`

export function FaceSlightlySmilingPlusIcon({ size = 24, animate, className, ...props }: FaceSlightlySmilingPlusIconProps) {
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
      className={`la-face-slightly-smiling-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.267 2.08a10 10 0 1 0 8.653 8.653" />
      <g className="la-face-slightly-smiling-plus__plus">
        <path d="M16 5h6" />
        <path d="M19 2v6" />
      </g>
      <path className="la-face-slightly-smiling-plus__eye" pathLength={1} d="M15 10V9" />
      <path className="la-face-slightly-smiling-plus__eye" pathLength={1} d="M9 10V9" />
      <path className="la-face-slightly-smiling-plus__fx-arch" pathLength={1} d="M13.1 10.4C14 8.53 16 8.53 16.9 10.4" />
      <path className="la-face-slightly-smiling-plus__fx-arch" pathLength={1} d="M7.1 10.4C8 8.53 10 8.53 10.9 10.4" />
      <path className="la-face-slightly-smiling-plus__smile" d="M16.472 15a6 6 0 0 1-8.943 0" />
      <path className="la-face-slightly-smiling-plus__fx-wide" pathLength={1} d="M17.81 12.5a6 6 0 0 1-11.62 0" />
    </svg>
  )
}

export default FaceSlightlySmilingPlusIcon
