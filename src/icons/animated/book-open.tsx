import type { SVGProps } from 'react'

export interface BookOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leafing through: a page lifts off the right, arches up over the spine (hinged on it, rising as it stands up)
// and flops onto the left page, and a second page follows on its heels; the book bumps as each one lands.
// The turning pages are stand-ins that start on the right page and end exactly on the left page.
const css = `
.la-book-open__fx-page-a, .la-book-open__fx-page-b { opacity: 0; }
.la-book-open__fx-page-a-leaf, .la-book-open__fx-page-b-leaf { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-open:hover .la-book-open__body, .la-book-open.la-on .la-book-open__body { animation: la-book-open-thud 1.1s both; }
.la-book-open:hover .la-book-open__fx-page-a, .la-book-open.la-on .la-book-open__fx-page-a { animation: la-book-open-show-a 1.1s linear both; }
.la-book-open:hover .la-book-open__fx-page-a-leaf, .la-book-open.la-on .la-book-open__fx-page-a-leaf { animation: la-book-open-turn-a 1.1s both; }
.la-book-open:hover .la-book-open__fx-page-b, .la-book-open.la-on .la-book-open__fx-page-b { animation: la-book-open-show-b 1.1s linear both; }
.la-book-open:hover .la-book-open__fx-page-b-leaf, .la-book-open.la-on .la-book-open__fx-page-b-leaf { animation: la-book-open-turn-b 1.1s both; }
@keyframes la-book-open-thud {
  0% { transform: none; }
  31.82% { transform: none; animation-timing-function: ease-in; }
  38.18% { transform: translateY(0.45px); animation-timing-function: ease-out; }
  46.36% { transform: translateY(-0.16px); animation-timing-function: ease-in-out; }
  51.82% { transform: none; animation-timing-function: ease-in; }
  58.18% { transform: translateY(0.7px); animation-timing-function: ease-out; }
  66.36% { transform: translateY(-0.24px); animation-timing-function: ease-in-out; }
  75.45%, 100% { transform: none; }
}
@keyframes la-book-open-show-a {
  0%, 0.73% { opacity: 0; }
  0.83%, 52.73% { opacity: 1; }
  52.83%, 100% { opacity: 0; }
}
@keyframes la-book-open-turn-a {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  7.64% { transform: skewY(-9deg) scaleX(.8); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  21% { transform: skewY(-5deg) scaleX(.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.18% { transform: skewY(2.5deg) scaleX(-1.02); animation-timing-function: ease-in-out; }
  45.45% { transform: skewY(-1deg) scaleX(-.99); animation-timing-function: ease-in-out; }
  52.73%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-show-b {
  0%, 24.36% { opacity: 0; }
  24.46%, 72.73% { opacity: 1; }
  72.83%, 100% { opacity: 0; }
}
@keyframes la-book-open-turn-b {
  0%, 23.64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  30.55% { transform: skewY(-9deg) scaleX(.8); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  42.64% { transform: skewY(-5deg) scaleX(.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  58.18% { transform: skewY(2.5deg) scaleX(-1.02); animation-timing-function: ease-in-out; }
  65.45% { transform: skewY(-1deg) scaleX(-.99); animation-timing-function: ease-in-out; }
  72.73%, 100% { transform: scaleX(-1); }
}
@media (prefers-reduced-motion: reduce) { .la-book-open .la-book-open__body, .la-book-open .la-book-open__fx-page-a, .la-book-open .la-book-open__fx-page-a-leaf, .la-book-open .la-book-open__fx-page-b, .la-book-open .la-book-open__fx-page-b-leaf { animation: none !important; } }
`

export function BookOpenIcon({ size = 24, animate, className, ...props }: BookOpenIconProps) {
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
      className={`la-book-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-open__body">
        <path d="M12 5v16" />
        <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
        <g className="la-book-open__fx-page-a">
          <path className="la-book-open__fx-page-a-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
        </g>
        <g className="la-book-open__fx-page-b">
          <path className="la-book-open__fx-page-b-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
        </g>
      </g>
    </svg>
  )
}

export default BookOpenIcon
