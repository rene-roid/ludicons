import { type SVGProps } from 'react'

export interface ArrowsToAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pressed flat: the arrows draw back as the axis draws in, then both press onto it at once and squeeze it out to its full
// length, hold it there, and ease back apart.
const css = `
.la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__axis { transform-box: view-box; transform-origin: 12px 12px;; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__axis, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__axis { animation: la-arrows-to-axis-horizontal-axis 0.95s both; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__arrow-a, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__arrow-a { animation: la-arrows-to-axis-horizontal-arrow-a 0.95s both; }
.la-arrows-to-axis-horizontal:hover .la-arrows-to-axis-horizontal__arrow-b, .la-arrows-to-axis-horizontal.la-on .la-arrows-to-axis-horizontal__arrow-b { animation: la-arrows-to-axis-horizontal-arrow-b 0.95s both; }
@keyframes la-arrows-to-axis-horizontal-axis {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: scaleX(.5); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  33% { transform: scaleX(.56); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-horizontal-arrow-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  36%, 54% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-horizontal-arrow-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  36%, 54% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__axis, .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__arrow-a, .la-arrows-to-axis-horizontal .la-arrows-to-axis-horizontal__arrow-b { animation: none !important; } }
`

export function ArrowsToAxisHorizontalIcon({ size = 24, animate, className, ...props }: ArrowsToAxisHorizontalIconProps) {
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
      className={`la-arrows-to-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-to-axis-horizontal__axis" d="M22 12H2" />
      <g className="la-arrows-to-axis-horizontal__arrow-a">
        <path d="M12 8V2" />
        <path d="m15 5-3 3-3-3" />
      </g>
      <g className="la-arrows-to-axis-horizontal__arrow-b">
        <path d="M12 22v-6" />
        <path d="m15 19-3-3-3 3" />
      </g>
    </svg>
  )
}

export default ArrowsToAxisHorizontalIcon
