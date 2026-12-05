import type { SVGProps } from 'react'

export interface BookmarkPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down (shared by the bookmarks): the ribbon is drawn up into a short tab under its top edge, hangs a
// beat, then drops to its full length and snaps taut; the jolt swings its forked tail out once before it eases
// to rest. While it moves, the ribbon is drawn by __fx stand-ins (top, two sides that scaleY from y=5, the fork
// riding on their ends with the same keyframes), so the line weight never changes; the Lucide path is hidden
// meanwhile and handed back on the last frame.
// Added: the plus spins away as the ribbon is drawn up, and spins back in once it has dropped.
const css = `
.la-bookmark-plus__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-plus__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-plus__fx-top, .la-bookmark-plus__fx-sides, .la-bookmark-plus__fx-fork { opacity: 0; }
.la-bookmark-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-bookmark-plus:hover .la-bookmark-plus__sway, .la-bookmark-plus.la-on .la-bookmark-plus__sway { animation: la-bookmark-plus-sway 1.1s both; }
.la-bookmark-plus:hover .la-bookmark-plus__ribbon, .la-bookmark-plus.la-on .la-bookmark-plus__ribbon { animation: la-bookmark-plus-hide 1.1s steps(1, end) both; }
.la-bookmark-plus:hover .la-bookmark-plus__fx-top, .la-bookmark-plus.la-on .la-bookmark-plus__fx-top { animation: la-bookmark-plus-show 1.1s steps(1, end) both; }
.la-bookmark-plus:hover .la-bookmark-plus__fx-sides, .la-bookmark-plus.la-on .la-bookmark-plus__fx-sides { animation: la-bookmark-plus-sides 1.1s both; }
.la-bookmark-plus:hover .la-bookmark-plus__fx-fork, .la-bookmark-plus.la-on .la-bookmark-plus__fx-fork { animation: la-bookmark-plus-fork 1.1s both; }
.la-bookmark-plus:hover .la-bookmark-plus__plus, .la-bookmark-plus.la-on .la-bookmark-plus__plus { animation: la-bookmark-plus-spin 1.1s both; }
@keyframes la-bookmark-plus-hide {
  0% { opacity: 1; }
  0.5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-plus-show {
  0% { opacity: 0; }
  0.5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-plus-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20% { transform: scaleY(0.42); opacity: 1; animation-timing-function: ease-in-out; }
  27.27% { transform: scaleY(0.4); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: scaleY(1.05); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.91%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-plus-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20% { transform: translateY(-8.7px); opacity: 1; animation-timing-function: ease-in-out; }
  27.27% { transform: translateY(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(0.75px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.91%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-plus-sway {
  0%, 39.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.09% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: ease-in-out; }
  61.82% { transform: rotate(2deg) skewX(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bookmark-plus-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  13%, 51% { transform: rotate(90deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.01% { transform: rotate(-90deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-plus .la-bookmark-plus__sway, .la-bookmark-plus .la-bookmark-plus__ribbon, .la-bookmark-plus .la-bookmark-plus__fx-top, .la-bookmark-plus .la-bookmark-plus__fx-sides, .la-bookmark-plus .la-bookmark-plus__fx-fork, .la-bookmark-plus .la-bookmark-plus__plus { animation: none !important; } }
`

export function BookmarkPlusIcon({ size = 24, animate, className, ...props }: BookmarkPlusIconProps) {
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
      className={`la-bookmark-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bookmark-plus__sway">
        <path className="la-bookmark-plus__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark-plus__stand">
          <path className="la-bookmark-plus__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark-plus__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark-plus__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <g className="la-bookmark-plus__plus">
          <path d="M12 7v6" />
          <path d="M15 10H9" />
        </g>
      </g>
    </svg>
  )
}

export default BookmarkPlusIcon
