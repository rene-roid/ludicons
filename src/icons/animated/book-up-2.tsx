import { type SVGProps, useId } from 'react'

export interface BookUp2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Sent
// up and out: the arrow crouches deep into the book and shoots out through the gap in the cover, away over the top,
// and a new one rises out of the pages into its place.
const css = `
.la-book-up-2 { overflow: visible; }
.la-book-up-2 .la-book-up-2__fx-bar { opacity: 0; }
.la-book-up-2 .la-book-up-2__lift { transform-box: view-box; transform-origin: 12px 8px; }
.la-book-up-2:hover .la-book-up-2__dip, .la-book-up-2.la-on .la-book-up-2__dip { animation: la-book-up-2-dip 1.2s both; }
.la-book-up-2:hover .la-book-up-2__lift, .la-book-up-2.la-on .la-book-up-2__lift { animation: la-book-up-2-lift 1.2s both; }
.la-book-up-2:hover .la-book-up-2__fx-bar, .la-book-up-2.la-on .la-book-up-2__fx-bar { animation: la-book-up-2-bar 1.2s both; }
@keyframes la-book-up-2-dip {
  0%, 15.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.67%, 63.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.17%, 100% { transform: none; }
}
@keyframes la-book-up-2-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83%, 20% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  35.83% { transform: translateY(-13px) scale(.8); animation-timing-function: steps(1, end); }
  36%, 43.33% { transform: translateY(16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33%, 100% { transform: none; }
}
@keyframes la-book-up-2-bar {
  0% { opacity: 0; transform: translateX(-16px); animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; transform: translateX(-16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.33% { opacity: 1; transform: translateX(16px); animation-timing-function: steps(1, end); }
  88.75%, 100% { opacity: 0; transform: translateX(16px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-up-2 .la-book-up-2__dip, .la-book-up-2 .la-book-up-2__lift, .la-book-up-2 .la-book-up-2__fx-bar { animation: none !important; } }
`

export function BookUp2Icon({ size = 24, animate, className, ...props }: BookUp2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const openId = `la-book-up-2-open-${uid}`
  const pagesId = `la-book-up-2-pages-${uid}`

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
      className={`la-book-up-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={openId}>
          <path d="M0-20h24v36H0z" />
        </clipPath>
        <clipPath id={pagesId}>
          <path d="M20 17H6.5a2.5 2.5 0 0 0 0 5H20z" />
        </clipPath>
      </defs>
      <g className="la-book-up-2__dip">
        <g clipPath={`url(#${openId})`}>
          <g className="la-book-up-2__lift">
            <path d="M12 13V7" />
            <path d="m9 10 3-3 3 3" />
            <path d="m9 5 3-3 3 3" />
          </g>
        </g>
        <g clipPath={`url(#${pagesId})`}>
        <path className="la-book-up-2__fx-bar" fill="currentColor" stroke="none" d="M4 17h16v5H4z" />
      </g>
        <path d="M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2" />
      </g>
    </svg>
  )
}

export default BookUp2Icon
