import { type SVGProps } from 'react'

export interface ArrowDownNarrowWideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tape measures: each bar is tugged, lets go and snaps back into its left end, the arrow jolts with each snap, then the arrow pumps down and the bars are pulled out again top to bottom, overshooting and wobbling into their lengths.
const css = `
.la-arrow-down-narrow-wide__bar { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrow-down-narrow-wide:hover .la-arrow-down-narrow-wide__bar, .la-arrow-down-narrow-wide.la-on .la-arrow-down-narrow-wide__bar { animation: la-arrow-down-narrow-wide-tape 1s both; }
.la-arrow-down-narrow-wide:hover .la-arrow-down-narrow-wide__bar-2, .la-arrow-down-narrow-wide.la-on .la-arrow-down-narrow-wide__bar-2 { animation-delay: .09s; }
.la-arrow-down-narrow-wide:hover .la-arrow-down-narrow-wide__bar-3, .la-arrow-down-narrow-wide.la-on .la-arrow-down-narrow-wide__bar-3 { animation-delay: .18s; }
.la-arrow-down-narrow-wide:hover .la-arrow-down-narrow-wide__arrow, .la-arrow-down-narrow-wide.la-on .la-arrow-down-narrow-wide__arrow { animation: la-arrow-down-narrow-wide-pump 1.18s both; }
@keyframes la-arrow-down-narrow-wide-tape {
  0%   { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-out; }
  9%   { transform: scaleX(1.1); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19%  { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  44%  { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%  { transform: scaleX(1.12); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  70%  { transform: scaleX(.95); }
  81%  { transform: scaleX(1.025); }
  91%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-down-narrow-wide-pump {
  0%, 14% { transform: none; }
  17%, 25%, 33% { transform: translateX(.6px); }
  21%, 29% { transform: none; }
  38% { transform: none; animation-timing-function: ease-in-out; }
  46%  { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%  { transform: translateY(2px); animation-timing-function: ease-out; }
  68%  { transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  79%  { transform: translateY(.2px); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-narrow-wide .la-arrow-down-narrow-wide__bar, .la-arrow-down-narrow-wide .la-arrow-down-narrow-wide__arrow { animation: none !important; } }
`

export function ArrowDownNarrowWideIcon({ size = 24, animate, className, ...props }: ArrowDownNarrowWideIconProps) {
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
      className={`la-arrow-down-narrow-wide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-narrow-wide__arrow">
        <path d="m3 16 4 4 4-4" />
        <path d="M7 20V4" />
      </g>
      <path className="la-arrow-down-narrow-wide__bar" pathLength={1} d="M11 4h4" />
      <path className="la-arrow-down-narrow-wide__bar la-arrow-down-narrow-wide__bar-2" pathLength={1} d="M11 8h7" />
      <path className="la-arrow-down-narrow-wide__bar la-arrow-down-narrow-wide__bar-3" pathLength={1} d="M11 12h10" />
    </svg>
  )
}

export default ArrowDownNarrowWideIcon
