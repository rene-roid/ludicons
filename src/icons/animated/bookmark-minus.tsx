import type { SVGProps } from 'react'

export interface BookmarkMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down (shared by the bookmarks): the ribbon is drawn up into a short tab under its top edge, hangs a
// beat, then drops to its full length and snaps taut; the jolt swings its forked tail out once and it eases
// straight back to rest. While it moves, the ribbon is drawn by __fx stand-ins (top, two sides that scaleY from y=5, the fork
// riding on their ends with the same keyframes), so the line weight never changes; the Lucide path is hidden
// meanwhile and handed back on the last frame.
// Fewer: the minus rides up and down with the ribbon (scaled to keep inside the short tab); once the ribbon has
// dropped it is struck through again: pulled back to a stub at its left end and drawn across to the right.
const css = `
.la-bookmark-minus__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-minus__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-minus__fx-top, .la-bookmark-minus__fx-sides, .la-bookmark-minus__fx-fork { opacity: 0; }
.la-bookmark-minus__ride { transform-box: view-box; transform-origin: 12px 10px; }
.la-bookmark-minus:hover .la-bookmark-minus__ride, .la-bookmark-minus.la-on .la-bookmark-minus__ride { animation: la-bookmark-minus-ride 1s both; }
.la-bookmark-minus:hover .la-bookmark-minus__sway, .la-bookmark-minus.la-on .la-bookmark-minus__sway { animation: la-bookmark-minus-sway 1s both; }
.la-bookmark-minus:hover .la-bookmark-minus__ribbon, .la-bookmark-minus.la-on .la-bookmark-minus__ribbon { animation: la-bookmark-minus-hide 1s steps(1, end) both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-top, .la-bookmark-minus.la-on .la-bookmark-minus__fx-top { animation: la-bookmark-minus-show 1s steps(1, end) both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-sides, .la-bookmark-minus.la-on .la-bookmark-minus__fx-sides { animation: la-bookmark-minus-sides 1s both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-fork, .la-bookmark-minus.la-on .la-bookmark-minus__fx-fork { animation: la-bookmark-minus-fork 1s both; }
.la-bookmark-minus:hover .la-bookmark-minus__minus, .la-bookmark-minus.la-on .la-bookmark-minus__minus { animation: la-bookmark-minus-strike 1s both; }
@keyframes la-bookmark-minus-ride {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: translateY(-2.83px) scale(0.707); animation-timing-function: ease-in-out; }
  25% { transform: translateY(-2.9px) scale(0.7); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateY(0.26px) scale(1.027); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-hide {
  0% { opacity: 1; }
  0.5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-minus-show {
  0% { opacity: 0; }
  0.5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-minus-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: scaleY(0.56); opacity: 1; animation-timing-function: ease-in-out; }
  25% { transform: scaleY(0.55); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: scaleY(1.04); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-minus-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  18% { transform: translateY(-6.6px); opacity: 1; animation-timing-function: ease-in-out; }
  25% { transform: translateY(-6.75px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateY(0.6px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-minus-sway {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-strike {
  0%, 46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  54%, 57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.72; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-minus .la-bookmark-minus__ride, .la-bookmark-minus .la-bookmark-minus__sway, .la-bookmark-minus .la-bookmark-minus__ribbon, .la-bookmark-minus .la-bookmark-minus__fx-top, .la-bookmark-minus .la-bookmark-minus__fx-sides, .la-bookmark-minus .la-bookmark-minus__fx-fork, .la-bookmark-minus .la-bookmark-minus__minus { animation: none !important; } }
`

export function BookmarkMinusIcon({ size = 24, animate, className, ...props }: BookmarkMinusIconProps) {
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
      className={`la-bookmark-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bookmark-minus__sway">
        <path className="la-bookmark-minus__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark-minus__stand">
          <path className="la-bookmark-minus__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark-minus__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark-minus__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <g className="la-bookmark-minus__ride">
          <path className="la-bookmark-minus__minus" pathLength={1} d="M15 10H9" />
        </g>
      </g>
    </svg>
  )
}

export default BookmarkMinusIcon
