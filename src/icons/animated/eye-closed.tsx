import { type SVGProps, useId } from 'react'

export interface EyeClosedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hidden: the lashes fold into the lid as it lifts, then it comes down shut again and the lashes grow back out of it,
// first in the middle and then at the corners. The lid moves as a circle that gets bigger as it rises, cut off level
// with its corners.
const css = `
.la-eye-closed .la-eye-closed__fx-lift { opacity: 0; }
.la-eye-closed:hover .la-eye-closed__lid, .la-eye-closed.la-on .la-eye-closed__lid { animation: la-eye-closed-lid 0.9s both; }
.la-eye-closed:hover .la-eye-closed__fx-lift, .la-eye-closed.la-on .la-eye-closed__fx-lift { animation: la-eye-closed-fx-lift 0.9s both; }
.la-eye-closed:hover .la-eye-closed__fx-lift-lid, .la-eye-closed.la-on .la-eye-closed__fx-lift-lid { animation: la-eye-closed-fx-lift-lid 0.9s both; }
.la-eye-closed:hover .la-eye-closed__in, .la-eye-closed.la-on .la-eye-closed__in { animation: la-eye-closed-in 0.9s both; }
.la-eye-closed:hover .la-eye-closed__out, .la-eye-closed.la-on .la-eye-closed__out { animation: la-eye-closed-out 0.9s both; }
@keyframes la-eye-closed-lid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  67.78%, 100% { opacity: 1; }
}
@keyframes la-eye-closed-fx-lift {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  67.78%, 100% { opacity: 0; }
}
@keyframes la-eye-closed-fx-lift-lid {
  0%, 10% { r: 10.64px; cy: 4.36px; animation-timing-function: linear; }
  12.71% { r: 10.71px; cy: 4.17px; animation-timing-function: linear; }
  15.43% { r: 10.92px; cy: 3.60px; animation-timing-function: linear; }
  18.14% { r: 11.39px; cy: 2.54px; animation-timing-function: linear; }
  20.87% { r: 12.35px; cy: 0.76px; animation-timing-function: linear; }
  23.58% { r: 14.25px; cy: -2.16px; animation-timing-function: linear; }
  26.3% { r: 16.94px; cy: -5.67px; animation-timing-function: linear; }
  29.01% { r: 20.04px; cy: -9.36px; animation-timing-function: linear; }
  31.73% { r: 22.72px; cy: -12.41px; animation-timing-function: linear; }
  34.44% { r: 23.83px; cy: -13.63px; animation-timing-function: linear; }
  38.89% { r: 23.83px; cy: -13.63px; animation-timing-function: linear; }
  42.1% { r: 22.72px; cy: -12.41px; animation-timing-function: linear; }
  45.31% { r: 20.04px; cy: -9.36px; animation-timing-function: linear; }
  48.52% { r: 16.94px; cy: -5.67px; animation-timing-function: linear; }
  51.73% { r: 14.25px; cy: -2.16px; animation-timing-function: linear; }
  54.93% { r: 12.35px; cy: 0.76px; animation-timing-function: linear; }
  58.14% { r: 11.39px; cy: 2.54px; animation-timing-function: linear; }
  61.36% { r: 10.92px; cy: 3.60px; animation-timing-function: linear; }
  64.57% { r: 10.71px; cy: 4.17px; animation-timing-function: linear; }
  67.78%, 100% { r: 10.64px; cy: 4.36px; }
}
@keyframes la-eye-closed-in {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; opacity: 1; animation-timing-function: steps(1, end); }
  13.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; opacity: 0; animation-timing-function: steps(1, end); }
  55.56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-eye-closed-out {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; opacity: 1; animation-timing-function: steps(1, end); }
  13.44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; opacity: 0; animation-timing-function: steps(1, end); }
  65.56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-eye-closed .la-eye-closed__lid, .la-eye-closed .la-eye-closed__fx-lift, .la-eye-closed .la-eye-closed__fx-lift-lid, .la-eye-closed .la-eye-closed__in, .la-eye-closed .la-eye-closed__out { animation: none !important; } }
`

export function EyeClosedIcon({ size = 24, animate, className, ...props }: EyeClosedIconProps) {
  const id = `la-eye-closed-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <clipPath id={`${id}-eye`}>
          <rect width="20" height="15" x="2" y="7.6" />
        </clipPath>
      </defs>
      <path className="la-eye-closed__in" pathLength={1} d="m15 18-.722-3.25" />
      <path className="la-eye-closed__lid" d="M2 8a10.645 10.645 0 0 0 20 0" />
      <g className="la-eye-closed__fx-lift">
        <g clipPath={`url(#${id}-eye)`}>
          <circle className="la-eye-closed__fx-lift-lid" cx="12" cy="4.36" r="10.64" />
        </g>
        <path className="la-eye-closed__fx-lift-ends" d="M2 8h.01M22 8h.01" />
      </g>
      <path className="la-eye-closed__out" pathLength={1} d="m20 15-1.726-2.05" />
      <path className="la-eye-closed__out" pathLength={1} d="m4 15 1.726-2.05" />
      <path className="la-eye-closed__in" pathLength={1} d="m9 18 .722-3.25" />
    </svg>
  )
}

export default EyeClosedIcon
