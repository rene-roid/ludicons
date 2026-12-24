import { type SVGProps, useId } from 'react'

export interface EyeClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hidden: the lashes fold into the lid and it lifts, then it sweeps down shut and the lashes snap out of it, first in the
// middle and then at the corners. The lid moves as a circle that gets bigger as it rises, cut off level with its corners.
const css = `
.la-eye-closed .la-eye-closed__fx-lift { opacity: 0; }
.la-eye-closed:hover .la-eye-closed__lid, .la-eye-closed.la-on .la-eye-closed__lid { animation: la-eye-closed-lid 0.8s both; }
.la-eye-closed:hover .la-eye-closed__fx-lift, .la-eye-closed.la-on .la-eye-closed__fx-lift { animation: la-eye-closed-lift 0.8s both; }
.la-eye-closed:hover .la-eye-closed__fx-lift-lid, .la-eye-closed.la-on .la-eye-closed__fx-lift-lid { animation: la-eye-closed-lift-lid 0.8s both; }
.la-eye-closed:hover .la-eye-closed__in, .la-eye-closed.la-on .la-eye-closed__in { animation: la-eye-closed-in 0.8s both; }
.la-eye-closed:hover .la-eye-closed__out, .la-eye-closed.la-on .la-eye-closed__out { animation: la-eye-closed-out 0.8s both; }
@keyframes la-eye-closed-lid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11.25% { opacity: 0; animation-timing-function: steps(1, end); }
  51.25%, 100% { opacity: 1; }
}
@keyframes la-eye-closed-lift {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.25% { opacity: 1; animation-timing-function: steps(1, end); }
  51.25%, 100% { opacity: 0; }
}
@keyframes la-eye-closed-lift-lid {
  0%, 11.25% { r: 10.64px; cy: 4.36px; animation-timing-function: linear; }
  15.625% { r: 11.01px; cy: 3.39px; animation-timing-function: linear; }
  20% { r: 12.5px; cy: 0.5px; animation-timing-function: linear; }
  23.75% { r: 15.36px; cy: -3.66px; animation-timing-function: linear; }
  27.5% { r: 19.26px; cy: -8.46px; animation-timing-function: linear; }
  32.5% { r: 22.89px; cy: -12.59px; animation-timing-function: linear; }
  37.5% { r: 23.83px; cy: -13.63px; animation-timing-function: linear; }
  41.25% { r: 21.25px; cy: -10.75px; animation-timing-function: linear; }
  44.375% { r: 16.8px; cy: -5.5px; animation-timing-function: linear; }
  46.875% { r: 13.56px; cy: -1.16px; animation-timing-function: linear; }
  49.375% { r: 11.52px; cy: 2.28px; animation-timing-function: linear; }
  51.25%, 100% { r: 10.64px; cy: 4.36px; }
}
@keyframes la-eye-closed-in {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  12.625% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  51.25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-eye-closed-out {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  12.625% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  62.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-eye-closed .la-eye-closed__lid, .la-eye-closed .la-eye-closed__fx-lift, .la-eye-closed .la-eye-closed__fx-lift-lid, .la-eye-closed .la-eye-closed__in, .la-eye-closed .la-eye-closed__out { animation: none !important; } }
`

export function EyeClosedIcon({ size = 24, animate, className, ...props }: EyeClosedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyeId = `la-eye-closed-eye-${uid}`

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
      className={`la-eye-closed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={eyeId}>
          <rect width="20" height="15" x="2" y="7.6" />
        </clipPath>
      </defs>
      <path className="la-eye-closed__in" pathLength={1} d="m15 18-.722-3.25" />
      <path className="la-eye-closed__lid" d="M2 8a10.645 10.645 0 0 0 20 0" />
      <g className="la-eye-closed__fx-lift">
        <g clipPath={`url(#${eyeId})`}>
          <circle className="la-eye-closed__fx-lift-lid" cx="12" cy="4.36" r="10.64" />
        </g>
        <path className="la-eye-closed__fx-lift-p" d="M2 8h.01M22 8h.01" />
      </g>
      <path className="la-eye-closed__out" pathLength={1} d="m20 15-1.726-2.05" />
      <path className="la-eye-closed__out" pathLength={1} d="m4 15 1.726-2.05" />
      <path className="la-eye-closed__in" pathLength={1} d="m9 18 .722-3.25" />
    </svg>
  )
}

export default EyeClosedIcon
