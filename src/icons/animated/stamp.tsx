import { type SVGProps, useId } from 'react'

export interface StampIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stamped: the stamp is lifted and fills with ink while the old print draws in below it; it is brought down on the
// paper, printing the line afresh, and as it eases up again the ink runs out of it onto the page.
const css = `
.la-stamp { overflow: visible; }
.la-stamp .la-stamp__fx-level { opacity: 0; }
.la-stamp:hover .la-stamp__stamp, .la-stamp.la-on .la-stamp__stamp { animation: la-stamp-stamp 1s both; }
.la-stamp:hover .la-stamp__fx-level, .la-stamp.la-on .la-stamp__fx-level { animation: la-stamp-fx-level 1s both; }
.la-stamp:hover .la-stamp__line, .la-stamp.la-on .la-stamp__line { animation: la-stamp-line 1s both; }
@keyframes la-stamp-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 30% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39%, 49% { transform: translateY(2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-stamp-fx-level {
  0% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 49% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-stamp-line {
  0% { opacity: 1; stroke-dasharray: 14 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23% { opacity: 1; stroke-dasharray: .01 60; stroke-dashoffset: -7; animation-timing-function: steps(1, end); }
  23.1% { opacity: 0; stroke-dasharray: .01 60; stroke-dashoffset: -7; animation-timing-function: steps(1, end); }
  37.2% { opacity: 1; stroke-dasharray: 4 60; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { opacity: 1; stroke-dasharray: 14 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-stamp .la-stamp__stamp, .la-stamp .la-stamp__fx-level, .la-stamp .la-stamp__line { animation: none !important; } }
`

export function StampIcon({ size = 24, animate, className, ...props }: StampIconProps) {
  const id = `la-stamp-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-stamp${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-base`}>
          <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
        </clipPath>
      </defs>
      <path className="la-stamp__line" d="M5 22h14" />
      <g className="la-stamp__stamp">
        <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
        <g clipPath={`url(#${id}-base)`}>
          <path className="la-stamp__fx-level" fill="currentColor" stroke="none" d="M3 12h18v7H3z" />
        </g>
        <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
      </g>
    </svg>
  )
}

export default StampIcon
