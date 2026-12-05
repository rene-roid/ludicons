import type { SVGProps } from 'react'

export interface BookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down (shared by the bookmarks): the ribbon is drawn up into a short tab under its top edge, hangs a
// beat, then drops to its full length and snaps taut; the jolt swings its forked tail out once before it eases
// to rest. While it moves, the ribbon is drawn by __fx stand-ins (top, two sides that scaleY from y=5, the fork
// riding on their ends with the same keyframes), so the line weight never changes; the Lucide path is hidden
// meanwhile and handed back on the last frame.
const css = `
.la-bookmark__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark__fx-top, .la-bookmark__fx-sides, .la-bookmark__fx-fork { opacity: 0; }
.la-bookmark:hover .la-bookmark__sway, .la-bookmark.la-on .la-bookmark__sway { animation: la-bookmark-sway 1s both; }
.la-bookmark:hover .la-bookmark__ribbon, .la-bookmark.la-on .la-bookmark__ribbon { animation: la-bookmark-hide 1s steps(1, end) both; }
.la-bookmark:hover .la-bookmark__fx-top, .la-bookmark.la-on .la-bookmark__fx-top { animation: la-bookmark-show 1s steps(1, end) both; }
.la-bookmark:hover .la-bookmark__fx-sides, .la-bookmark.la-on .la-bookmark__fx-sides { animation: la-bookmark-sides 1s both; }
.la-bookmark:hover .la-bookmark__fx-fork, .la-bookmark.la-on .la-bookmark__fx-fork { animation: la-bookmark-fork 1s both; }
@keyframes la-bookmark-hide {
  0% { opacity: 1; }
  0.5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-show {
  0% { opacity: 0; }
  0.5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  22% { transform: scaleY(0.42); opacity: 1; animation-timing-function: ease-in-out; }
  30% { transform: scaleY(0.4); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: scaleY(1.05); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  22% { transform: translateY(-8.7px); opacity: 1; animation-timing-function: ease-in-out; }
  30% { transform: translateY(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(0.75px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-sway {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(2deg) skewX(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark .la-bookmark__sway, .la-bookmark .la-bookmark__ribbon, .la-bookmark .la-bookmark__fx-top, .la-bookmark .la-bookmark__fx-sides, .la-bookmark .la-bookmark__fx-fork { animation: none !important; } }
`

export function BookmarkIcon({ size = 24, animate, className, ...props }: BookmarkIconProps) {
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
      <g className="la-bookmark__sway">
        <path className="la-bookmark__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark__stand">
          <path className="la-bookmark__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
      </g>
    </svg>
  )
}

export default BookmarkIcon
