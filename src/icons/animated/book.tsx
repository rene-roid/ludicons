import type { SVGProps } from 'react'

export interface BookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The title is set on the cover: three lines of text shoot out of the spine one after the other, stop in place across the
// cover, hold long enough to be seen, and are drawn back into the spine.
const css = `
.la-book__fx-line-1, .la-book__fx-line-2, .la-book__fx-line-3 { opacity: 0; }
.la-book:hover .la-book__fx-line-1, .la-book.la-on .la-book__fx-line-1 { animation: la-book-line-1 .95s both; }
.la-book:hover .la-book__fx-line-2, .la-book.la-on .la-book__fx-line-2 { animation: la-book-line-2 .95s both; }
.la-book:hover .la-book__fx-line-3, .la-book.la-on .la-book__fx-line-3 { animation: la-book-line-3 .95s both; }
@keyframes la-book-line-1 {
  0% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .5, .2, 1); }
  29.47%, 54.74% { opacity: 1; stroke-dasharray: 8 40; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.68% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.79%, 100% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; }
}
@keyframes la-book-line-2 {
  0%, 9.47% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .5, .2, 1); }
  38.95%, 64.21% { opacity: 1; stroke-dasharray: 5 40; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.16% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83.26%, 100% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; }
}
@keyframes la-book-line-3 {
  0%, 18.95% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .5, .2, 1); }
  48.42%, 73.68% { opacity: 1; stroke-dasharray: 8 40; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.63% { opacity: 1; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.74%, 100% { opacity: 0; stroke-dasharray: 0.01 40; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book .la-book__fx-line-1, .la-book .la-book__fx-line-2, .la-book .la-book__fx-line-3 { animation: none !important; } }
`

export function BookIcon({ size = 24, animate, className, ...props }: BookIconProps) {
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
      className={`la-book${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path className="la-book__fx-line-1" d="M4 6h14" />
      <path className="la-book__fx-line-2" d="M4 9.5h14" />
      <path className="la-book__fx-line-3" d="M4 13h14" />
    </svg>
  )
}

export default BookIcon
