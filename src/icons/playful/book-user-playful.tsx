import { type SVGProps, useId } from 'react'

export interface BookUserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). The
// person on it comes up close to see who is there, until their face fills the cover, breaks into a smile, winks at
// you and steps back into the picture.
const css = `
.la-book-user-playful .la-book-user-playful__fx-body, .la-book-user-playful .la-book-user-playful__fx-face, .la-book-user-playful .la-book-user-playful__fx-eyes, .la-book-user-playful .la-book-user-playful__fx-smile { opacity: 0; }
.la-book-user-playful .la-book-user-playful__fx-face { transform-box: view-box; transform-origin: 12px 9.3px; }
.la-book-user-playful:hover .la-book-user-playful__dip, .la-book-user-playful.la-on .la-book-user-playful__dip { animation: la-book-user-playful-dip 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__person, .la-book-user-playful.la-on .la-book-user-playful__person { animation: la-book-user-playful-person 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__fx-face, .la-book-user-playful.la-on .la-book-user-playful__fx-face { animation: la-book-user-playful-face 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__fx-body, .la-book-user-playful.la-on .la-book-user-playful__fx-body { animation: la-book-user-playful-body 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__fx-eyes, .la-book-user-playful.la-on .la-book-user-playful__fx-eyes { animation: la-book-user-playful-eyes 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__fx-smile, .la-book-user-playful.la-on .la-book-user-playful__fx-smile { animation: la-book-user-playful-smile 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__fx-eyes-wink, .la-book-user-playful.la-on .la-book-user-playful__fx-eyes-wink { animation: la-book-user-playful-eyes-wink 1.25s both; }
.la-book-user-playful:hover .la-book-user-playful__fx-eyes-open, .la-book-user-playful.la-on .la-book-user-playful__fx-eyes-open { animation: la-book-user-playful-eyes-open 1.25s both; }
@keyframes la-book-user-playful-dip {
  0%, 21.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.2% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.8%, 90.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  105.6% { transform: none; }
}
@keyframes la-book-user-playful-person {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.8% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-book-user-playful-face {
  0% { opacity: 0; transform: translateY(-1.3px) scale(.455); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: translateY(-1.3px) scale(.455); stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2%, 72% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4% { opacity: 1; transform: translateY(-1.3px) scale(.455); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  90.56%, 100% { opacity: 0; transform: translateY(-1.3px) scale(.455); stroke-width: 4.4px; }
}
@keyframes la-book-user-playful-body {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  18.4%, 76.8% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  90.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.56%, 100% { opacity: 0; transform: none; }
}
@keyframes la-book-user-playful-eyes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.6% { opacity: 1; animation-timing-function: steps(1, end); }
  72.8%, 100% { opacity: 0; }
}
@keyframes la-book-user-playful-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.6% { opacity: 1; animation-timing-function: steps(1, end); }
  72.8%, 100% { opacity: 0; }
}
@keyframes la-book-user-playful-eyes-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; animation-timing-function: steps(1, end); }
  59.2%, 100% { opacity: 0; }
}
@keyframes la-book-user-playful-eyes-open {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44.8% { opacity: 0; animation-timing-function: steps(1, end); }
  59.2%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-book-user-playful .la-book-user-playful__dip, .la-book-user-playful .la-book-user-playful__person, .la-book-user-playful .la-book-user-playful__fx-face, .la-book-user-playful .la-book-user-playful__fx-body, .la-book-user-playful .la-book-user-playful__fx-eyes, .la-book-user-playful .la-book-user-playful__fx-smile, .la-book-user-playful .la-book-user-playful__fx-eyes-wink, .la-book-user-playful .la-book-user-playful__fx-eyes-open { animation: none !important; } }
`

export function BookUserPlayfulIcon({ size = 24, animate, className, ...props }: BookUserPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pageId = `la-book-user-playful-page-${uid}`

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
      className={`la-book-user-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={pageId}>
          <path d="M4.5 2.5h15v13.5h-15z" />
        </clipPath>
      </defs>
      <g className="la-book-user-playful__dip">
        <g className="la-book-user-playful__person">
          <path d="M15 13a3 3 0 1 0-6 0" />
          <circle cx="12" cy="8" r="2" />
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <g clipPath={`url(#${pageId})`}>
          <path className="la-book-user-playful__fx-body" d="M15 13a3 3 0 1 0-6 0" />
          <circle className="la-book-user-playful__fx-face" cx="12" cy="9.3" r="4.4" />
        </g>
        <g className="la-book-user-playful__fx-eyes" strokeWidth="1.8">
          <path className="la-book-user-playful__fx-eyes-left" d="M10.3 8.5v.4" />
          <path className="la-book-user-playful__fx-eyes-open" d="M13.7 8.5v.4" />
          <path className="la-book-user-playful__fx-eyes-wink" strokeWidth="1.5" d="M13.1 8.8h1.3" />
        </g>
        <path className="la-book-user-playful__fx-smile" strokeWidth="1.5" d="M10.3 11.1a2.4 2.4 0 0 0 3.4 0" />
      </g>
    </svg>
  )
}

export default BookUserPlayfulIcon
