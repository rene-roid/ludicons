import type { SVGProps } from 'react'

export interface BookDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made real: the dashes of the placeholder stretch forward along the outline until they join into a solid book,
// which drops into place with the same rock as book's slap; then the dashes shrink back to a placeholder.
// The solid outline is a stand-in on Lucide's book path whose dash pattern matches the dashed pieces exactly.
const css = `
.la-book-dashed__fx-outline { opacity: 0; }
.la-book-dashed__fx-outline-stroke { transform-box: view-box; transform-origin: 12px 12px; }
.la-book-dashed:hover .la-book-dashed__dashes, .la-book-dashed.la-on .la-book-dashed__dashes { animation: la-book-dashed-hide 1.15s linear both; }
.la-book-dashed:hover .la-book-dashed__fx-outline, .la-book-dashed.la-on .la-book-dashed__fx-outline { animation: la-book-dashed-show 1.15s linear both; }
.la-book-dashed:hover .la-book-dashed__fx-outline-stroke, .la-book-dashed.la-on .la-book-dashed__fx-outline-stroke { animation: la-book-dashed-join 1.15s both; }
@keyframes la-book-dashed-hide {
  0%, 0.5% { opacity: 1; }
  0.6%, 99.4% { opacity: 0; }
  99.5%, 100% { opacity: 1; }
}
@keyframes la-book-dashed-show {
  0%, 0.5% { opacity: 0; }
  0.6%, 99.4% { opacity: 1; }
  99.5%, 100% { opacity: 0; }
}
@keyframes la-book-dashed-join {
  0% { stroke-dasharray: 5.5 4 1.5 4 5.43 4 1.5 4 4.57 4 1.5 4 3 4 3.07 4 1.5 4 10.85 4 1.5 4 2.5 6; transform: none; animation-timing-function: cubic-bezier(.55, 0, .4, 1); }
  31.3% { stroke-dasharray: 9.5 0 5.5 0 9.43 0 5.5 0 8.57 0 5.5 0 7 0 7.07 0 5.5 0 14.85 0 5.5 0 8.5 0; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.39% { stroke-dasharray: 9.5 0 5.5 0 9.43 0 5.5 0 8.57 0 5.5 0 7 0 7.07 0 5.5 0 14.85 0 5.5 0 8.5 0; transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  46.09% { stroke-dasharray: 9.5 0 5.5 0 9.43 0 5.5 0 8.57 0 5.5 0 7 0 7.07 0 5.5 0 14.85 0 5.5 0 8.5 0; transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  54.78% { stroke-dasharray: 9.5 0 5.5 0 9.43 0 5.5 0 8.57 0 5.5 0 7 0 7.07 0 5.5 0 14.85 0 5.5 0 8.5 0; transform: rotate(.5deg); animation-timing-function: ease-in-out; }
  62.61% { stroke-dasharray: 9.5 0 5.5 0 9.43 0 5.5 0 8.57 0 5.5 0 7 0 7.07 0 5.5 0 14.85 0 5.5 0 8.5 0; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  93.91%, 100% { stroke-dasharray: 5.5 4 1.5 4 5.43 4 1.5 4 4.57 4 1.5 4 3 4 3.07 4 1.5 4 10.85 4 1.5 4 2.5 6; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-dashed .la-book-dashed__dashes, .la-book-dashed .la-book-dashed__fx-outline, .la-book-dashed .la-book-dashed__fx-outline-stroke { animation: none !important; } }
`

export function BookDashedIcon({ size = 24, animate, className, ...props }: BookDashedIconProps) {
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
      className={`la-book-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-dashed__dashes">
        <path d="M12 17h1.5" />
        <path d="M12 22h1.5" />
        <path d="M12 2h1.5" />
        <path d="M17.5 22H19a1 1 0 0 0 1-1" />
        <path d="M17.5 2H19a1 1 0 0 1 1 1v1.5" />
        <path d="M20 14v3h-2.5" />
        <path d="M20 8.5V10" />
        <path d="M4 10V8.5" />
        <path d="M4 19.5V14" />
        <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H8" />
        <path d="M8 22H6.5a1 1 0 0 1 0-5H8" />
      </g>
      <g className="la-book-dashed__fx-outline">
        <path className="la-book-dashed__fx-outline-stroke" d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookDashedIcon
