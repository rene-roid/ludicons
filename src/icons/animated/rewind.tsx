import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RewindIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Faster and faster, backwards: solid arrow-shaped bursts stream through both triangles the way they point, the
// first one slowly, each one quicker than the last, until the final burst carries the pair out past the left edge;
// they ease back. The bursts are clipped to the insides of the triangles (fast-forward, mirrored).
const css = `
.la-rewind { overflow: visible; }
.la-rewind .la-rewind__fx-burst { opacity: 0; }
.la-rewind:hover .la-rewind__pair, .la-rewind.la-on .la-rewind__pair { animation: la-rewind-carry 1.1s both; }
.la-rewind:hover .la-rewind__fx-burst, .la-rewind.la-on .la-rewind__fx-burst { animation: la-rewind-stream 1.1s both; }
@keyframes la-rewind-carry {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 80% { transform: translateX(-3.5px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-rewind-stream {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, .2, .7, .55); }
  84% { opacity: 1; transform: translateX(-86px); animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rewind .la-rewind__pair, .la-rewind .la-rewind__fx-burst { animation: none !important; } }
`

export function RewindIcon({ size = 24, animate, className, ...props }: RewindIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-rewind${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-rewind-inside-${uid}`} clipPathUnits="userSpaceOnUse">
          <path d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />
          <path d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />
        </clipPath>
      </defs>
      <g className="la-rewind__pair">
        <g clipPath={`url(#la-rewind-inside-${uid})`}>
          <path className="la-rewind__fx-burst" d="M34 2h-6l-7 10 7 10h6l-7-10zM64 2h-6l-7 10 7 10h6l-7-10zM90 2h-6l-7 10 7 10h6l-7-10z" fill="currentColor" stroke="none" />
        </g>
        <path d="M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z" />
        <path d="M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z" />
      </g>
    </svg>
  )
}

export default RewindIcon
