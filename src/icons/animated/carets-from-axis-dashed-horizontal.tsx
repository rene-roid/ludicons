import { type SVGProps, useId } from 'react'

export interface CaretsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired from the axis: both carets press up against it and ink runs out of it into them until they are
// solid; then they are shot off to their places, and the ink runs on out through their tips.
const css = `
.la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__fx-ink-lo, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__fx-ink-hi { opacity: 0; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__axis, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__axis { animation: la-carets-from-axis-dashed-horizontal-axis 0.92s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__lo, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__lo { animation: la-carets-from-axis-dashed-horizontal-lo 0.92s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__hi, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__hi { animation: la-carets-from-axis-dashed-horizontal-hi 0.92s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__fx-ink-lo, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__fx-ink-lo { animation: la-carets-from-axis-dashed-horizontal-ink-lo 0.92s both; }
.la-carets-from-axis-dashed-horizontal:hover .la-carets-from-axis-dashed-horizontal__fx-ink-hi, .la-carets-from-axis-dashed-horizontal.la-on .la-carets-from-axis-dashed-horizontal__fx-ink-hi { animation: la-carets-from-axis-dashed-horizontal-ink-hi 0.92s both; }
@keyframes la-carets-from-axis-dashed-horizontal-axis {
  0%, 19.57% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.65%, 47.83% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.87%, 100% { stroke-width: 2px; }
}
@keyframes la-carets-from-axis-dashed-horizontal-lo {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.83%, 46.74% { transform: translateY(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58.7%, 69.57% { transform: translateY(-0.95px); animation-timing-function: ease-in-out; }
  95.65%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-hi {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.83%, 46.74% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58.7%, 69.57% { transform: translateY(0.95px); animation-timing-function: ease-in-out; }
  95.65%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-ink-lo {
  0% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  20.65% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.65%, 65.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  89.13% { opacity: 1; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  89.35% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-carets-from-axis-dashed-horizontal-ink-hi {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  20.65% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.65%, 65.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  89.13% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  89.35% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__axis, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__lo, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__hi, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__fx-ink-lo, .la-carets-from-axis-dashed-horizontal .la-carets-from-axis-dashed-horizontal__fx-ink-hi { animation: none !important; } }
`

export function CaretsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisDashedHorizontalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tipLoId = `la-carets-from-axis-dashed-horizontal-tip-lo-${uid}`
  const tipHiId = `la-carets-from-axis-dashed-horizontal-tip-hi-${uid}`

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
      className={`la-carets-from-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={tipLoId}>
          <path d="M7.298 6.288A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
        </clipPath>
        <clipPath id={tipHiId}>
          <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
        </clipPath>
      </defs>
      <g className="la-carets-from-axis-dashed-horizontal__axis">
        <path d="M10 12H8" />
        <path d="M16 12h-2" />
        <path d="M22 12h-2" />
        <path d="M4 12H2" />
      </g>
      <g className="la-carets-from-axis-dashed-horizontal__lo">
        <path d="M7.298 6.288A1 1 0 0 0 8 8h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z" />
        <g clipPath={`url(#${tipLoId})`}>
          <path className="la-carets-from-axis-dashed-horizontal__fx-ink-lo" fill="currentColor" stroke="none" d="M5 0h14v10H5z" />
        </g>
      </g>
      <g className="la-carets-from-axis-dashed-horizontal__hi">
        <path d="M7.298 17.712A1 1 0 0 1 8 16h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z" />
        <g clipPath={`url(#${tipHiId})`}>
          <path className="la-carets-from-axis-dashed-horizontal__fx-ink-hi" fill="currentColor" stroke="none" d="M5 14h14v10H5z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedHorizontalIcon
