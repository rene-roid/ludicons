import type { SVGProps } from 'react'

export interface BookCopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied: the copy behind is drawn up into the original until the two are one book, the original presses down
// on it, ka-chunk, and the copy is shoved back out down-left while the original lifts back.
// The back book is the front one moved by (-6, 5), so at the top of the move it lies exactly on the front one.
const css = `
.la-book-copy:hover .la-book-copy__copy, .la-book-copy.la-on .la-book-copy__copy { animation: la-book-copy-copy 0.95s both; }
.la-book-copy:hover .la-book-copy__original, .la-book-copy.la-on .la-book-copy__original { animation: la-book-copy-press 0.95s both; }
@keyframes la-book-copy-copy {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  29.47% { transform: translate(6px, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.79% { transform: translate(5.3px, -4.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11% { transform: translate(5.3px, -4.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.16%, 100% { transform: none; }
}
@keyframes la-book-copy-press {
  0%, 29.47% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.79% { transform: translate(-.7px, .6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11% { transform: translate(-.7px, .6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-copy .la-book-copy__copy, .la-book-copy .la-book-copy__original { animation: none !important; } }
`

export function BookCopyIcon({ size = 24, animate, className, ...props }: BookCopyIconProps) {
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
      className={`la-book-copy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-copy__copy">
        <path d="M5 7a2 2 0 0 0-2 2v11" />
        <path d="M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21" />
      </g>
      <path className="la-book-copy__original" d="M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10" />
    </svg>
  )
}

export default BookCopyIcon
