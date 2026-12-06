import type { SVGProps } from 'react'

export interface BookmarkXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down (shared by the bookmarks): the ribbon is drawn up into a short tab under its top edge, hangs a
// beat, then drops to its full length and snaps taut; the jolt swings its forked tail out once and it eases
// straight back to rest. While it moves, the ribbon is drawn by __fx stand-ins (top, two sides that scaleY from y=5, the fork
// riding on their ends with the same keyframes), so the line weight never changes; the Lucide path is hidden
// meanwhile and handed back on the last frame.
// Unsaved: the X is printed on the ribbon, so it rides up with it (shrinking into the short tab) and drops back
// down with it; then it is pressed on again like a rubber stamp: it lifts toward you, tilted, and slams down
// (overshooting small), and the blow knocks the whole bookmark down a little before it eases back.
const css = `
.la-bookmark-x__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-x__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-x__fx-top, .la-bookmark-x__fx-sides, .la-bookmark-x__fx-fork { opacity: 0; }
.la-bookmark-x:hover .la-bookmark-x__sway, .la-bookmark-x.la-on .la-bookmark-x__sway { animation: la-bookmark-x-sway 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__ribbon, .la-bookmark-x.la-on .la-bookmark-x__ribbon { animation: la-bookmark-x-hide 1.1s steps(1, end) both; }
.la-bookmark-x:hover .la-bookmark-x__fx-top, .la-bookmark-x.la-on .la-bookmark-x__fx-top { animation: la-bookmark-x-show 1.1s steps(1, end) both; }
.la-bookmark-x:hover .la-bookmark-x__fx-sides, .la-bookmark-x.la-on .la-bookmark-x__fx-sides { animation: la-bookmark-x-sides 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__fx-fork, .la-bookmark-x.la-on .la-bookmark-x__fx-fork { animation: la-bookmark-x-fork 1.1s both; }
.la-bookmark-x__cross { transform-box: fill-box; transform-origin: center; }
.la-bookmark-x__knock { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-x:hover .la-bookmark-x__cross, .la-bookmark-x.la-on .la-bookmark-x__cross { animation: la-bookmark-x-stamp 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__knock, .la-bookmark-x.la-on .la-bookmark-x__knock { animation: la-bookmark-x-knock 1.1s both; }
@keyframes la-bookmark-x-hide {
  0% { opacity: 1; }
  0.5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-x-show {
  0% { opacity: 0; }
  0.5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-x-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: scaleY(0.56); opacity: 1; animation-timing-function: ease-in-out; }
  25% { transform: scaleY(0.55); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: scaleY(1.04); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-x-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: translateY(-6.6px); opacity: 1; animation-timing-function: ease-in-out; }
  25% { transform: translateY(-6.75px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateY(0.6px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-x-sway {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bookmark-x-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: translateY(-2.4px) scale(.76); animation-timing-function: ease-in-out; }
  25% { transform: translateY(-2.45px) scale(.76); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateY(.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  51% { transform: scale(1.3) rotate(-14deg); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  57% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-bookmark-x-knock {
  0%, 56.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translateY(1px) scale(1.03, .96); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-x .la-bookmark-x__sway, .la-bookmark-x .la-bookmark-x__ribbon, .la-bookmark-x .la-bookmark-x__fx-top, .la-bookmark-x .la-bookmark-x__fx-sides, .la-bookmark-x .la-bookmark-x__fx-fork, .la-bookmark-x .la-bookmark-x__cross, .la-bookmark-x .la-bookmark-x__knock { animation: none !important; } }
`

export function BookmarkXIcon({ size = 24, animate, className, ...props }: BookmarkXIconProps) {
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
      className={`la-bookmark-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bookmark-x__knock">
      <g className="la-bookmark-x__sway">
        <path className="la-bookmark-x__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark-x__stand">
          <path className="la-bookmark-x__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark-x__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark-x__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <g className="la-bookmark-x__cross">
          <path d="m14.5 7.5-5 5" />
          <path d="m9.5 7.5 5 5" />
        </g>
      </g>
      </g>
    </svg>
  )
}

export default BookmarkXIcon
