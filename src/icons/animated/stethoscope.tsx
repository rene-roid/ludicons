import type { SVGProps } from 'react'

export interface StethoscopeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Listening: the chest piece finds a heart, which beats lub-dub, and each beat runs as a thump down the tube, round
// the bend and up both arms to the ears.
const css = `
.la-stethoscope { overflow: visible; }
.la-stethoscope__fx-tube, .la-stethoscope__fx-arm-l, .la-stethoscope__fx-arm-r, .la-stethoscope__fx-heart { opacity: 0; }
.la-stethoscope__fx-heart { transform-box: view-box; transform-origin: 20px 12px; }
.la-stethoscope:hover .la-stethoscope__disc, .la-stethoscope.la-on .la-stethoscope__disc { animation: la-stethoscope-disc 1.2s both; }
.la-stethoscope:hover .la-stethoscope__fx-heart, .la-stethoscope.la-on .la-stethoscope__fx-heart { animation: la-stethoscope-heart 1.2s both; }
.la-stethoscope:hover .la-stethoscope__fx-tube, .la-stethoscope.la-on .la-stethoscope__fx-tube { animation: la-stethoscope-tube 1.2s both; }
.la-stethoscope:hover .la-stethoscope__fx-arm-l, .la-stethoscope.la-on .la-stethoscope__fx-arm-l { animation: la-stethoscope-arm-l 1.2s both; }
.la-stethoscope:hover .la-stethoscope__fx-arm-r, .la-stethoscope.la-on .la-stethoscope__fx-arm-r { animation: la-stethoscope-arm-r 1.2s both; }
@keyframes la-stethoscope-disc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  94.17%, 100% { opacity: 1; }
}
@keyframes la-stethoscope-heart {
  0% { opacity: 0; transform: scale(0.4); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(0.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { opacity: 1; transform: scale(0.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { opacity: 1; transform: scale(0.78); }
  39.17% { opacity: 1; transform: scale(0.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: scale(1.04); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { opacity: 1; transform: scale(0.82); }
  80% { opacity: 1; transform: scale(0.82); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.08% { opacity: 1; transform: scale(0.42); animation-timing-function: steps(1, end); }
  94.17%, 100% { opacity: 0; transform: scale(0.4); }
}
@keyframes la-stethoscope-tube {
  0% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.83% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  33.33% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  33.42% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40.83% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  58.33% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  58.42%, 100% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; }
}
@keyframes la-stethoscope-arm-l {
  0% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.5% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.5% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  72.58%, 100% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; }
}
@keyframes la-stethoscope-arm-r {
  0% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.5% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.5% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  72.58%, 100% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-stethoscope .la-stethoscope__disc, .la-stethoscope .la-stethoscope__fx-heart, .la-stethoscope .la-stethoscope__fx-tube, .la-stethoscope .la-stethoscope__fx-arm-l, .la-stethoscope .la-stethoscope__fx-arm-r { animation: none !important; } }
`

export function StethoscopeIcon({ size = 24, animate, className, ...props }: StethoscopeIconProps) {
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
      className={`la-stethoscope${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 2v2" />
      <path d="M5 2v2" />
      <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15a6 6 0 0 0 12 0v-3" />
      <circle className="la-stethoscope__disc" cx="20" cy="10" r="2" />
      <path className="la-stethoscope__fx-tube" pathLength={1} strokeWidth={4.4} d="M20 13v2a6 6 0 0 1-12 0" />
      <path className="la-stethoscope__fx-arm-l" pathLength={1} strokeWidth={4.4} d="M8 15a6 6 0 0 1-6-6V5a2 2 0 0 1 2-2h1" />
      <path className="la-stethoscope__fx-arm-r" pathLength={1} strokeWidth={4.4} d="M8 15a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2h-1" />
      <path className="la-stethoscope__fx-heart" fill="currentColor" stroke="none" d="M20 13.4C17.4 11 15.8 9.5 15.8 7.6A2.3 2.3 0 0 1 20 6.3 2.3 2.3 0 0 1 24.2 7.6C24.2 9.5 22.6 11 20 13.2z" />
    </svg>
  )
}

export default StethoscopeIcon
