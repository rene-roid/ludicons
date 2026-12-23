import type { SVGProps } from 'react'

export interface LibraryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone picks a book: it is pulled up out of the row and opens in the air while its neighbour slumps into the gap,
// a page is turned, and the book is shut and pushed back in, which props the leaning one up again.
const css = `
.la-library .la-library__lean { transform-box: view-box; transform-origin: 20px 20px; }
.la-library .la-library__fx-left { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-library .la-library__fx-right { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-library .la-library__fx-page { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-library:hover .la-library__book, .la-library.la-on .la-library__book { animation: la-library-book 1.2s both; }
.la-library:hover .la-library__lean, .la-library.la-on .la-library__lean { animation: la-library-lean 1.2s both; }
.la-library:hover .la-library__fx-left, .la-library.la-on .la-library__fx-left { animation: la-library-left 1.2s both; }
.la-library:hover .la-library__fx-right, .la-library.la-on .la-library__fx-right { animation: la-library-left 1.2s both; }
.la-library:hover .la-library__fx-page, .la-library.la-on .la-library__fx-page { animation: la-library-page 1.2s both; }
@keyframes la-library-book {
  0% { transform: translate(0px, 0px); stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67% { transform: translate(0px, -4px); stroke-dasharray: 0.5 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: translate(5px, -3.4px); stroke-dasharray: 0.44 2; animation-timing-function: linear; }
  66.67% { transform: translate(5px, -3.4px); stroke-dasharray: 0.44 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17% { transform: translate(0px, -4px); stroke-dasharray: 0.5 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.83% { transform: translate(0px, 0px); stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  100% { transform: translate(0px, 0px); stroke-dasharray: 1.05 2; }
}
@keyframes la-library-lean {
  0% { transform: none; animation-timing-function: linear; }
  7.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.83% { transform: rotate(-26.5deg); animation-timing-function: linear; }
  77.5% { transform: rotate(-26.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-library-left {
  0% { opacity: 0; transform: scaleX(.12); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scaleX(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: none; animation-timing-function: linear; }
  60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.67% { opacity: 1; transform: scaleX(.12); animation-timing-function: steps(1, end); }
  66.75% { opacity: 0; transform: scaleX(.12); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scaleX(.12); }
}
@keyframes la-library-page {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  51.67% { opacity: 1; transform: scaleX(-1); animation-timing-function: linear; }
  60% { opacity: 1; transform: scaleX(-1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.67% { opacity: 1; transform: scaleX(-.12); animation-timing-function: steps(1, end); }
  66.75% { opacity: 0; transform: scaleX(-.12); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scaleX(-.12); }
}
@media (prefers-reduced-motion: reduce) { .la-library .la-library__book, .la-library .la-library__lean, .la-library .la-library__fx-left, .la-library .la-library__fx-right, .la-library .la-library__fx-page { animation: none !important; } }
`

export function LibraryIcon({ size = 24, animate, className, ...props }: LibraryIconProps) {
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
      className={`la-library${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-library__lean" d="m16 6 4 14" />
      <path className="la-library__book" pathLength={1} d="M12 6v14" />
      <path d="M8 8v12" />
      <path d="M4 4v16" />
      <path className="la-library__fx-left" d="M17 3.3C15.6 2.3 13.9 2 12.3 2v6c1.6 0 3.3.3 4.7 1.3" />
      <path className="la-library__fx-right" d="M17 3.3C18.4 2.3 20.1 2 21.7 2v6c-1.6 0-3.3.3-4.7 1.3" />
      <path className="la-library__fx-page" fill="currentColor" d="M17 3.3C18.4 2.3 20.1 2 21.7 2v6c-1.6 0-3.3.3-4.7 1.3z" />
    </svg>
  )
}

export default LibraryIcon
