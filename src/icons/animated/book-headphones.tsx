import { type SVGProps, useId } from 'react'

export interface BookHeadphonesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). An
// audiobook with music: the left cup thumps and a note pops up from behind the book, the right cup thumps and
// another one follows, and both hop on the last beat.
const css = `
.la-book-headphones { overflow: visible; }
.la-book-headphones .la-book-headphones__fx-hop, .la-book-headphones .la-book-headphones__fx-note-l, .la-book-headphones .la-book-headphones__fx-note-r, .la-book-headphones .la-book-headphones__fx-cup-l, .la-book-headphones .la-book-headphones__fx-cup-r { opacity: 0; }
.la-book-headphones .la-book-headphones__fx-cup-l { transform-box: fill-box; transform-origin: center; }
.la-book-headphones .la-book-headphones__fx-cup-r { transform-box: fill-box; transform-origin: center; }
.la-book-headphones .la-book-headphones__fx-note-l { transform-box: view-box; transform-origin: 0px 0px; }
.la-book-headphones .la-book-headphones__fx-note-r { transform-box: view-box; transform-origin: 0px 0px; }
.la-book-headphones:hover .la-book-headphones__dip, .la-book-headphones.la-on .la-book-headphones__dip { animation: la-book-headphones-dip 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-cup-l, .la-book-headphones.la-on .la-book-headphones__fx-cup-l { animation: la-book-headphones-cup-l 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-cup-r, .la-book-headphones.la-on .la-book-headphones__fx-cup-r { animation: la-book-headphones-cup-r 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-note-l, .la-book-headphones.la-on .la-book-headphones__fx-note-l { animation: la-book-headphones-note-l 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-note-r, .la-book-headphones.la-on .la-book-headphones__fx-note-r { animation: la-book-headphones-note-r 1.2s both; }
.la-book-headphones:hover .la-book-headphones__fx-hop, .la-book-headphones.la-on .la-book-headphones__fx-hop { animation: la-book-headphones-hop 1.2s both; }
@keyframes la-book-headphones-dip {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 28.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.17%, 53.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.17%, 100% { transform: none; }
}
@keyframes la-book-headphones-cup-l {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.33% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  23.5% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  71.83%, 100% { opacity: 0; transform: scale(.6); }
}
@keyframes la-book-headphones-cup-r {
  0% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  28.33% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  46.83% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  71.83%, 100% { opacity: 0; transform: scale(.6); }
}
@keyframes la-book-headphones-note-l {
  0% { opacity: 0; transform: translate(7.6px, 8px); animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: translate(7.6px, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 80% { opacity: 1; transform: translate(7.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.17% { opacity: 1; transform: translate(7.6px, 8px); animation-timing-function: steps(1, end); }
  89.33%, 100% { opacity: 0; transform: translate(7.6px, 8px); }
}
@keyframes la-book-headphones-note-r {
  0% { opacity: 0; transform: translate(16.6px, 8px); animation-timing-function: steps(1, end); }
  29.17% { opacity: 1; transform: translate(16.6px, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5%, 80% { opacity: 1; transform: translate(16.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.17% { opacity: 1; transform: translate(16.6px, 8px); animation-timing-function: steps(1, end); }
  89.33%, 100% { opacity: 0; transform: translate(16.6px, 8px); }
}
@keyframes la-book-headphones-hop {
  0%, 53.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.17% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 99.92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-headphones .la-book-headphones__dip, .la-book-headphones .la-book-headphones__fx-cup-l, .la-book-headphones .la-book-headphones__fx-cup-r, .la-book-headphones .la-book-headphones__fx-note-l, .la-book-headphones .la-book-headphones__fx-note-r, .la-book-headphones .la-book-headphones__fx-hop { animation: none !important; } }
`

export function BookHeadphonesIcon({ size = 24, animate, className, ...props }: BookHeadphonesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-book-headphones-above-${uid}`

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
      className={`la-book-headphones${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={aboveId}>
          <path d="M-4-14h32V1H-4z" />
        </clipPath>
      </defs>
      <g className="la-book-headphones__dip">
        <g clipPath={`url(#${aboveId})`}>
          <g className="la-book-headphones__fx-hop">
            <path className="la-book-headphones__fx-note-l" d="M-2.4 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M-.4 0V-5.6c.2 1.7 2.9 1.7 2.9 4" />
            <path className="la-book-headphones__fx-note-r" d="M-3.2 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M1.2-.8a1 1 0 1 0 2 0a1 1 0 1 0-2 0M-1.2 0V-5l4.4-.8v5" />
          </g>
        </g>
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="M8 12v-2a4 4 0 0 1 8 0v2" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="9" cy="12" r="1" />
        <circle className="la-book-headphones__fx-cup-l" cx="8.7" cy="12.2" r="2.8" fill="currentColor" stroke="none" />
        <circle className="la-book-headphones__fx-cup-r" cx="15.3" cy="12.2" r="2.8" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default BookHeadphonesIcon
