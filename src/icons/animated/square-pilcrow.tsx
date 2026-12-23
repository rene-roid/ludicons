import { useId } from 'react'
import type { SVGProps } from 'react'

export interface SquarePilcrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New paragraph: the page dips, then feeds up one line: the mark rolls up out of the window behind the frame's top edge and
// the next line's mark rolls in from the bottom edge and takes its place. The frame is drawn on top, so the marks are cut
// exactly by its edges.
const css = `
.la-square-pilcrow .la-square-pilcrow__fx-next { opacity: 0; transform: translateY(16px); }
.la-square-pilcrow:hover .la-square-pilcrow__feed, .la-square-pilcrow.la-on .la-square-pilcrow__feed { animation: la-square-pilcrow-feed 1s both; }
.la-square-pilcrow:hover .la-square-pilcrow__fx-next, .la-square-pilcrow.la-on .la-square-pilcrow__fx-next { animation: la-square-pilcrow-next 1s steps(1, end) both; }
@keyframes la-square-pilcrow-feed {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 22% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  84%, 99% { transform: translateY(-16px); animation-timing-function: step-end; }
  100% { transform: none; }
}
@keyframes la-square-pilcrow-next {
  0% { opacity: 1; transform: translateY(16px); }
  100% { opacity: 0; transform: translateY(16px); }
}
@media (prefers-reduced-motion: reduce) { .la-square-pilcrow .la-square-pilcrow__feed, .la-square-pilcrow .la-square-pilcrow__fx-next { animation: none !important; } }
`

export function SquarePilcrowIcon({ size = 24, animate, className, ...props }: SquarePilcrowIconProps) {
  const clip = `la-square-pilcrow-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-square-pilcrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clip}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <g className="la-square-pilcrow__feed">
          <path d="M12 12H9.5a2.5 2.5 0 0 1 0-5H17" />
          <path d="M12 7v10" />
          <path d="M16 7v10" />
          {/* the next line's mark, one line below */}
          <path className="la-square-pilcrow__fx-next" d="M12 12H9.5a2.5 2.5 0 0 1 0-5H17M12 7v10M16 7v10" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquarePilcrowIcon
