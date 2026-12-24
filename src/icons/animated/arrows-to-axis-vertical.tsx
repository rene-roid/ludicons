import { type SVGProps } from 'react'

export interface ArrowsToAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pressed flat: the arrows draw back as the axis draws in, then both press onto it at once and squeeze it out to its full
// length, hold it there, and ease back apart.
const css = `
.la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__axis { transform-box: view-box; transform-origin: 12px 12px;; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__axis, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__axis { animation: la-arrows-to-axis-vertical-axis 0.95s both; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__arrow-a, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__arrow-a { animation: la-arrows-to-axis-vertical-arrow-a 0.95s both; }
.la-arrows-to-axis-vertical:hover .la-arrows-to-axis-vertical__arrow-b, .la-arrows-to-axis-vertical.la-on .la-arrows-to-axis-vertical__arrow-b { animation: la-arrows-to-axis-vertical-arrow-b 0.95s both; }
@keyframes la-arrows-to-axis-vertical-axis {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: scaleY(.5); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  33% { transform: scaleY(.56); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-vertical-arrow-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  36%, 54% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-arrows-to-axis-vertical-arrow-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translateX(0.8px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  36%, 54% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__axis, .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__arrow-a, .la-arrows-to-axis-vertical .la-arrows-to-axis-vertical__arrow-b { animation: none !important; } }
`

export function ArrowsToAxisVerticalIcon({ size = 24, animate, className, ...props }: ArrowsToAxisVerticalIconProps) {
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
      className={`la-arrows-to-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrows-to-axis-vertical__axis" d="M12 22V2" />
      <g className="la-arrows-to-axis-vertical__arrow-a">
        <path d="M2 12h6" />
        <path d="m5 15 3-3-3-3" />
      </g>
      <g className="la-arrows-to-axis-vertical__arrow-b">
        <path d="M16 12h6" />
        <path d="m19 15-3-3 3-3" />
      </g>
    </svg>
  )
}

export default ArrowsToAxisVerticalIcon
