import { type SVGProps, useId } from 'react'

export interface BookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ribbon is drawn up short, then drops back to its full length, saved: solid ink from top to tail (shared by
// the bookmarks). Then the ink runs back out through the tail.
const css = `
.la-bookmark .la-bookmark__fx-top, .la-bookmark .la-bookmark__fx-tail, .la-bookmark .la-bookmark__fx-ink { opacity: 0; }
.la-bookmark:hover .la-bookmark__dip, .la-bookmark.la-on .la-bookmark__dip { animation: la-bookmark-dip 1.1s both; }
.la-bookmark:hover .la-bookmark__ribbon, .la-bookmark.la-on .la-bookmark__ribbon { animation: la-bookmark-ribbon 1.1s both; }
.la-bookmark:hover .la-bookmark__ride, .la-bookmark.la-on .la-bookmark__ride { animation: la-bookmark-ride 1.1s both; }
.la-bookmark:hover .la-bookmark__fx-top, .la-bookmark.la-on .la-bookmark__fx-top { animation: la-bookmark-top 1.1s both; }
.la-bookmark:hover .la-bookmark__fx-tail, .la-bookmark.la-on .la-bookmark__fx-tail { animation: la-bookmark-top 1.1s both; }
.la-bookmark:hover .la-bookmark__fx-ink, .la-bookmark.la-on .la-bookmark__fx-ink { animation: la-bookmark-ink 1.1s both; }
.la-bookmark:hover .la-bookmark__wet, .la-bookmark.la-on .la-bookmark__wet { animation: la-bookmark-wet 1.1s both; }
@keyframes la-bookmark-dip {
  0%, 30.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.18%, 100% { transform: none; }
}
@keyframes la-bookmark-ribbon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.91% { opacity: 0; animation-timing-function: steps(1, end); }
  31.82%, 100% { opacity: 1; }
}
@keyframes la-bookmark-ride {
  0%, 0.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.36%, 100% { transform: none; }
}
@keyframes la-bookmark-top {
  0% { opacity: 0; fill: transparent; animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; fill: currentColor; animation-timing-function: steps(1, end); }
  31.82%, 100% { opacity: 0; fill: currentColor; }
}
@keyframes la-bookmark-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.82% { opacity: 1; animation-timing-function: steps(1, end); }
  91.82%, 100% { opacity: 0; }
}
@keyframes la-bookmark-wet {
  0%, 63.64% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  91.82% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark .la-bookmark__dip, .la-bookmark .la-bookmark__ribbon, .la-bookmark .la-bookmark__ride, .la-bookmark .la-bookmark__fx-top, .la-bookmark .la-bookmark__fx-tail, .la-bookmark .la-bookmark__fx-ink, .la-bookmark .la-bookmark__wet { animation: none !important; } }
`

export function BookmarkIcon({ size = 24, animate, className, ...props }: BookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-bookmark-under-${uid}`
  const levelId = `la-bookmark-level-${uid}`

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
      className={`la-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={underId}>
          <path d="M0 7h24v18H0z" />
        </clipPath>
        <clipPath id={levelId}>
          <path className="la-bookmark__wet" d="M0 2h24v22H0z" />
        </clipPath>
      </defs>
      <g className="la-bookmark__dip">
        <path className="la-bookmark__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <path className="la-bookmark__fx-top" d="M5 7.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5" />
        <g clipPath={`url(#${underId})`}>
          <g className="la-bookmark__ride">
            <path className="la-bookmark__fx-tail" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <g>
          <g clipPath={`url(#${levelId})`}>
            <path className="la-bookmark__fx-ink" fill="currentColor" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookmarkIcon
