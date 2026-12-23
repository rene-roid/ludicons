import { useId } from 'react'
import type { SVGProps } from 'react'

export interface FastForwardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Faster and faster: solid arrow-shaped bursts stream through both triangles the way they point, the first one slowly,
// each one quicker than the last, until the final burst carries the pair out past the right edge; they ease back.
// The bursts are clipped to the insides of the triangles.
const css = `
.la-fast-forward { overflow: visible; }
.la-fast-forward .la-fast-forward__fx-burst { opacity: 0; }
.la-fast-forward:hover .la-fast-forward__pair, .la-fast-forward.la-on .la-fast-forward__pair { animation: la-fast-forward-carry 1.1s both; }
.la-fast-forward:hover .la-fast-forward__fx-burst, .la-fast-forward.la-on .la-fast-forward__fx-burst { animation: la-fast-forward-stream 1.1s both; }
@keyframes la-fast-forward-stream {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, .2, .7, .55); }
  84% { opacity: 1; transform: translateX(86px); animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-fast-forward-carry {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 80% { transform: translateX(3.5px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fast-forward .la-fast-forward__pair, .la-fast-forward .la-fast-forward__fx-burst { animation: none !important; } }
`

export function FastForwardIcon({ size = 24, animate, className, ...props }: FastForwardIconProps) {
  const clipId = `la-fast-forward-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-fast-forward${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <path d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" />
          <path d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" />
        </clipPath>
      </defs>
      <g className="la-fast-forward__pair">
        <g clipPath={`url(#${clipId})`}>
          <path className="la-fast-forward__fx-burst" d="M-10 2h6l7 10-7 10h-6l7-10zM-40 2h6l7 10-7 10h-6l7-10zM-66 2h6l7 10-7 10h-6l7-10z" fill="currentColor" stroke="none" />
        </g>
        <path d="M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z" />
        <path d="M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z" />
      </g>
    </svg>
  )
}

export default FastForwardIcon
