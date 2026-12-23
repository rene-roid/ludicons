import { useId, type SVGProps } from 'react'

export interface ArrowsFromAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the axis: both arrows are swallowed by the axis while it draws itself in toward the middle, it holds its breath for a
// moment with nothing else left, and then lets go: the axis snaps out to its length and fires an arrow each way.
const css = `
.la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__axis, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__axis { animation: la-arrows-from-axis-horizontal-axis 0.85s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__arrow-a, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__arrow-a { animation: la-arrows-from-axis-horizontal-arrow-a 0.85s both; }
.la-arrows-from-axis-horizontal:hover .la-arrows-from-axis-horizontal__arrow-b, .la-arrows-from-axis-horizontal.la-on .la-arrows-from-axis-horizontal__arrow-b { animation: la-arrows-from-axis-horizontal-arrow-b 0.85s both; }
@keyframes la-arrows-from-axis-horizontal-axis {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  31% { transform: scaleX(0.55); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47% { transform: scaleX(0.42); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  68% { transform: none; }
  100% { transform: none; }
}
@keyframes la-arrows-from-axis-horizontal-arrow-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  31% { transform: translateY(10.5px); animation-timing-function: linear; }
  49% { transform: translateY(10.5px); animation-timing-function: cubic-bezier(.15, .8, .3, 1); }
  82% { transform: none; }
  100% { transform: none; }
}
@keyframes la-arrows-from-axis-horizontal-arrow-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  31% { transform: translateY(-10.5px); animation-timing-function: linear; }
  49% { transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.15, .8, .3, 1); }
  82% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__axis, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__arrow-a, .la-arrows-from-axis-horizontal .la-arrows-from-axis-horizontal__arrow-b { animation: none !important; } }
`

export function ArrowsFromAxisHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsFromAxisHorizontalIconProps) {
  const id = `la-arrows-from-axis-horizontal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-arrows-from-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-a`}>
          <path d="M0 0h24v11H0z" />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d="M0 13h24v11H0z" />
        </clipPath>
      </defs>
      <path className="la-arrows-from-axis-horizontal__axis" d="M22 12H2" />
      {/* each arrow lives on its own side of the axis, so it goes in behind the line */}
      <g clipPath={`url(#${id}-a)`}>
        <g className="la-arrows-from-axis-horizontal__arrow-a">
          <path d="M12 2v6" />
          <path d="m15 5-3-3-3 3" />
        </g>
      </g>
      <g clipPath={`url(#${id}-b)`}>
        <g className="la-arrows-from-axis-horizontal__arrow-b">
          <path d="M12 16v6" />
          <path d="m15 19-3 3-3-3" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowsFromAxisHorizontalIcon
