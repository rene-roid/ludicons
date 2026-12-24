import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BookImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). A day
// in the picture: the sun sets behind the hill and rises again, bigger and shining, then settles back into its
// place in the drawing.
const css = `
.la-book-image .la-book-image__fx-shine { opacity: 0; }
.la-book-image .la-book-image__fx-hole { transform: scale(0); }
.la-book-image .la-book-image__sun, .la-book-image .la-book-image__fx-hole { transform-box: view-box; transform-origin: 10px 8px; }
.la-book-image:hover .la-book-image__sun, .la-book-image.la-on .la-book-image__sun { animation: la-book-image-sun 1.05s both; }
.la-book-image:hover .la-book-image__fx-shine, .la-book-image.la-on .la-book-image__fx-shine { animation: la-book-image-shine 1.05s both; }
.la-book-image:hover .la-book-image__fx-hole, .la-book-image.la-on .la-book-image__fx-hole { animation: la-book-image-hole 1.05s both; }
@keyframes la-book-image-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  25.71%, 31.43% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.05%, 72.38% { transform: scale(1.42); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-book-image-shine {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.62% { opacity: 1; animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; }
}
@keyframes la-book-image-hole {
  0%, 72.38% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  92.38%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-image .la-book-image__sun, .la-book-image .la-book-image__fx-shine, .la-book-image .la-book-image__fx-hole { animation: none !important; } }
`

export function BookImageIcon({ size = 24, animate, className, ...props }: BookImageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-book-image-sky-${uid}`
  const holeId = `la-book-image-hole-${uid}`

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
      className={`la-book-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={skyId}>
          <path d="M5 3h14v8.3l-.4-.4a3 3 0 0 0-4.2 0L8.8 16.5H5z" />
        </clipPath>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-book-image__fx-hole" cx="10" cy="8" r="1.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g>
        <path d="m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" />
        <g clipPath={`url(#${skyId})`}>
          <g className="la-book-image__sun">
            <circle cx="10" cy="8" r="2" />
            <g mask={`url(#${holeId})`}>
              <circle className="la-book-image__fx-shine" cx="10" cy="8" r="1.6" fill="currentColor" stroke="none" />
            </g>
          </g>
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookImageIcon
