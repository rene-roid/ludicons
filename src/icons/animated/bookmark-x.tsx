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
// Unsaved: the X rides up and down with the ribbon (scaled to keep inside the short tab); once the ribbon has
// dropped the X shakes "no", twisting hard one way and the other, each turn smaller, and eases still.
const css = `
.la-bookmark-x__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-x__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-x__fx-top, .la-bookmark-x__fx-sides, .la-bookmark-x__fx-fork { opacity: 0; }
.la-bookmark-x__ride { transform-box: view-box; transform-origin: 12px 10px; }
.la-bookmark-x__x { transform-box: fill-box; transform-origin: center; }
.la-bookmark-x:hover .la-bookmark-x__ride, .la-bookmark-x.la-on .la-bookmark-x__ride { animation: la-bookmark-x-ride 1s both; }
.la-bookmark-x:hover .la-bookmark-x__sway, .la-bookmark-x.la-on .la-bookmark-x__sway { animation: la-bookmark-x-sway 1s both; }
.la-bookmark-x:hover .la-bookmark-x__ribbon, .la-bookmark-x.la-on .la-bookmark-x__ribbon { animation: la-bookmark-x-hide 1s steps(1, end) both; }
.la-bookmark-x:hover .la-bookmark-x__fx-top, .la-bookmark-x.la-on .la-bookmark-x__fx-top { animation: la-bookmark-x-show 1s steps(1, end) both; }
.la-bookmark-x:hover .la-bookmark-x__fx-sides, .la-bookmark-x.la-on .la-bookmark-x__fx-sides { animation: la-bookmark-x-sides 1s both; }
.la-bookmark-x:hover .la-bookmark-x__fx-fork, .la-bookmark-x.la-on .la-bookmark-x__fx-fork { animation: la-bookmark-x-fork 1s both; }
.la-bookmark-x:hover .la-bookmark-x__x, .la-bookmark-x.la-on .la-bookmark-x__x { animation: la-bookmark-x-no 1s both; }
@keyframes la-bookmark-x-ride {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: translateY(-2.83px) scale(0.707); animation-timing-function: ease-in-out; }
  25% { transform: translateY(-2.9px) scale(0.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateY(0.26px) scale(1.027); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 100% { transform: none; }
}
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
@keyframes la-bookmark-x-no {
  0%, 46% { transform: none; animation-timing-function: ease-in-out; }
  52% { transform: rotate(-18deg); animation-timing-function: ease-in-out; }
  59% { transform: rotate(15deg); animation-timing-function: ease-in-out; }
  66% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  73% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-x .la-bookmark-x__ride, .la-bookmark-x .la-bookmark-x__sway, .la-bookmark-x .la-bookmark-x__ribbon, .la-bookmark-x .la-bookmark-x__fx-top, .la-bookmark-x .la-bookmark-x__fx-sides, .la-bookmark-x .la-bookmark-x__fx-fork, .la-bookmark-x .la-bookmark-x__x { animation: none !important; } }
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
      <g className="la-bookmark-x__sway">
        <path className="la-bookmark-x__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark-x__stand">
          <path className="la-bookmark-x__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark-x__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark-x__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <g className="la-bookmark-x__ride">
          <g className="la-bookmark-x__x">
            <path d="m14.5 7.5-5 5" />
            <path d="m9.5 7.5 5 5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookmarkXIcon
