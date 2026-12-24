import { type SVGProps, useId } from 'react'

export interface CaretsFromAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired from the axis: both carets press up against it and ink runs out of it into them until they are
// solid; then they are shot off to their places, and the ink runs on out through their tips.
const css = `
.la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__fx-ink-lo, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__fx-ink-hi { opacity: 0; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__axis, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__axis { animation: la-carets-from-axis-dashed-vertical-axis 0.92s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__lo, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__lo { animation: la-carets-from-axis-dashed-vertical-lo 0.92s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__hi, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__hi { animation: la-carets-from-axis-dashed-vertical-hi 0.92s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__fx-ink-lo, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__fx-ink-lo { animation: la-carets-from-axis-dashed-vertical-ink-lo 0.92s both; }
.la-carets-from-axis-dashed-vertical:hover .la-carets-from-axis-dashed-vertical__fx-ink-hi, .la-carets-from-axis-dashed-vertical.la-on .la-carets-from-axis-dashed-vertical__fx-ink-hi { animation: la-carets-from-axis-dashed-vertical-ink-hi 0.92s both; }
@keyframes la-carets-from-axis-dashed-vertical-axis {
  0%, 19.57% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.65%, 47.83% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.87%, 100% { stroke-width: 2px; }
}
@keyframes la-carets-from-axis-dashed-vertical-lo {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.83%, 46.74% { transform: translateX(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58.7%, 69.57% { transform: translateX(-0.95px); animation-timing-function: ease-in-out; }
  95.65%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-hi {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.83%, 46.74% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58.7%, 69.57% { transform: translateX(0.95px); animation-timing-function: ease-in-out; }
  95.65%, 100% { transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-ink-lo {
  0% { opacity: 0; transform: translateX(9px); animation-timing-function: steps(1, end); }
  20.65% { opacity: 1; transform: translateX(9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.65%, 65.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  89.13% { opacity: 1; transform: translateX(-9px); animation-timing-function: steps(1, end); }
  89.35% { opacity: 0; transform: translateX(-9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-carets-from-axis-dashed-vertical-ink-hi {
  0% { opacity: 0; transform: translateX(-9px); animation-timing-function: steps(1, end); }
  20.65% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.65%, 65.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  89.13% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  89.35% { opacity: 0; transform: translateX(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__axis, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__lo, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__hi, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__fx-ink-lo, .la-carets-from-axis-dashed-vertical .la-carets-from-axis-dashed-vertical__fx-ink-hi { animation: none !important; } }
`

export function CaretsFromAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: CaretsFromAxisDashedVerticalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tipLoId = `la-carets-from-axis-dashed-vertical-tip-lo-${uid}`
  const tipHiId = `la-carets-from-axis-dashed-vertical-tip-hi-${uid}`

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
      className={`la-carets-from-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={tipLoId}>
          <path d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
        </clipPath>
        <clipPath id={tipHiId}>
          <path d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
        </clipPath>
      </defs>
      <g className="la-carets-from-axis-dashed-vertical__axis">
        <path d="M12 14v2" />
        <path d="M12 20v2" />
        <path d="M12 2v2" />
        <path d="M12 8v2" />
      </g>
      <g className="la-carets-from-axis-dashed-vertical__lo">
        <path d="M6.288 16.703A1 1 0 0 0 8.001 16V8a1 1 0 0 0-1.713-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />
        <g clipPath={`url(#${tipLoId})`}>
          <path className="la-carets-from-axis-dashed-vertical__fx-ink-lo" fill="currentColor" stroke="none" d="M0 5h10v14H0z" />
        </g>
      </g>
      <g className="la-carets-from-axis-dashed-vertical__hi">
        <path d="M17.712 16.703A1 1 0 0 1 15.999 16V8a1 1 0 0 1 1.713-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />
        <g clipPath={`url(#${tipHiId})`}>
          <path className="la-carets-from-axis-dashed-vertical__fx-ink-hi" fill="currentColor" stroke="none" d="M14 5h10v14H14z" />
        </g>
      </g>
    </svg>
  )
}

export default CaretsFromAxisDashedVerticalIcon
