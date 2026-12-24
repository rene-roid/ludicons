import type { SVGProps } from 'react'

export interface BookSearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story (shared by the closed books). Looked up: the magnifying glass
// slips out of its corner and swoops up over the cover, growing as it comes near, and through it the book looks
// back with two blinking eyes. While the glass is away the book is whole (__fx patches close the corner).
const css = `
.la-book-search-playful .la-book-search-playful__fx-heal, .la-book-search-playful .la-book-search-playful__fx-eyes { opacity: 0; }
.la-book-search-playful .la-book-search-playful__lens { transform-box: view-box; transform-origin: 17px 18px; }
.la-book-search-playful .la-book-search-playful__eye { transform-box: fill-box; transform-origin: center; }
.la-book-search-playful:hover .la-book-search-playful__lens, .la-book-search-playful.la-on .la-book-search-playful__lens { animation: la-book-search-playful-lens 1.25s both; }
.la-book-search-playful:hover .la-book-search-playful__fx-heal, .la-book-search-playful.la-on .la-book-search-playful__fx-heal { animation: la-book-search-playful-heal 1.25s both; }
.la-book-search-playful:hover .la-book-search-playful__fx-eyes, .la-book-search-playful.la-on .la-book-search-playful__fx-eyes { animation: la-book-search-playful-eyes 1.25s both; }
.la-book-search-playful:hover .la-book-search-playful__eye, .la-book-search-playful.la-on .la-book-search-playful__eye { animation: la-book-search-playful-eye 1.25s both; }
@keyframes la-book-search-playful-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  8.8% { transform: translate(-2.5px, -4px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  23.2%, 72% { transform: translate(-6.6px, -9px) scale(1.35); stroke-width: 1.5px; animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  82.4% { transform: translate(-2.5px, -4px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  92.8%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-search-playful-heal {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; animation-timing-function: steps(1, end); }
  78.4%, 100% { opacity: 0; }
}
@keyframes la-book-search-playful-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23.2%, 38.4% { opacity: 1; transform: translateX(-.35px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.6%, 57.6% { opacity: 1; transform: translateX(.35px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; transform: none; }
}
@keyframes la-book-search-playful-eye {
  0%, 24% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6%, 50.4% { transform: none; animation-timing-function: steps(1, end); }
  51.2% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  56.8%, 68.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-search-playful .la-book-search-playful__lens, .la-book-search-playful .la-book-search-playful__fx-heal, .la-book-search-playful .la-book-search-playful__fx-eyes, .la-book-search-playful .la-book-search-playful__eye { animation: none !important; } }
`

export function BookSearchPlayfulIcon({ size = 24, animate, className, ...props }: BookSearchPlayfulIconProps) {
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
      className={`la-book-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 22H5.5a1 1 0 0 1 0-5h4.501" />
      <path d="M3 19.5v-15A2.5 2.5 0 0 1 5.5 2H18a1 1 0 0 1 1 1v8" />
      <path className="la-book-search-playful__fx-heal" d="M19 11v10a1 1 0 0 1-1 1h-7" />
      <path className="la-book-search-playful__fx-heal" d="M10.001 17H19" />
      <g className="la-book-search-playful__lens">
        <path d="m21 22-1.879-1.878" />
        <circle cx="17" cy="18" r="3" />
        <g className="la-book-search-playful__fx-eyes" strokeWidth="1.3">
          <path className="la-book-search-playful__fx-eyes-l la-book-search-playful__eye" d="M15.9 17.4v1.2" />
          <path className="la-book-search-playful__fx-eyes-r la-book-search-playful__eye" d="M18.1 17.4v1.2" />
        </g>
      </g>
    </svg>
  )
}

export default BookSearchPlayfulIcon
