import type { SVGProps } from 'react'

export interface BookmarkOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No more bookmarks: the slash pulls back and the cut ribbon heals (__fx patches over the gaps); the ribbon is drawn
// up into a short tab and dropped like the other bookmarks, but the slash slices back down the instant it snaps
// taut and it is cut again: no swing, the whole sign is held squashed under the blow, shivering, then lets go.
// While it moves the ribbon is drawn by __fx stand-ins (a fixed top, sides that scaleY from y=5, the fork riding
// on their ends with the same keyframes), and the Lucide paths are handed back on the last frame.
const css = `
.la-bookmark-off__thud { transform-box: view-box; transform-origin: 12px 21px; }
.la-bookmark-off__fx-sides, .la-bookmark-off__fx-patch-side { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-off__fx-top, .la-bookmark-off__fx-sides, .la-bookmark-off__fx-fork, .la-bookmark-off__fx-patch-top, .la-bookmark-off__fx-patch-side { opacity: 0; }
.la-bookmark-off:hover .la-bookmark-off__thud, .la-bookmark-off.la-on .la-bookmark-off__thud { animation: la-bookmark-off-thud 1.1s both; }
.la-bookmark-off:hover .la-bookmark-off__ribbon, .la-bookmark-off.la-on .la-bookmark-off__ribbon { animation: la-bookmark-off-hide 1.1s steps(1, end) both; }
.la-bookmark-off:hover .la-bookmark-off__fx-top, .la-bookmark-off.la-on .la-bookmark-off__fx-top { animation: la-bookmark-off-show 1.1s steps(1, end) both; }
.la-bookmark-off:hover .la-bookmark-off__fx-sides, .la-bookmark-off.la-on .la-bookmark-off__fx-sides { animation: la-bookmark-off-sides 1.1s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-fork, .la-bookmark-off.la-on .la-bookmark-off__fx-fork { animation: la-bookmark-off-fork 1.1s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-patch-top, .la-bookmark-off.la-on .la-bookmark-off__fx-patch-top { animation: la-bookmark-off-patch-top 1.1s steps(1, end) both; }
.la-bookmark-off:hover .la-bookmark-off__fx-patch-side, .la-bookmark-off.la-on .la-bookmark-off__fx-patch-side { animation: la-bookmark-off-patch-side 1.1s both; }
.la-bookmark-off:hover .la-bookmark-off__slash, .la-bookmark-off.la-on .la-bookmark-off__slash { animation: la-bookmark-off-slash 1.1s both; }
@keyframes la-bookmark-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  11%, 45.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bookmark-off-hide {
  0% { opacity: 1; }
  .5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-off-show {
  0% { opacity: 0; }
  .5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-off-patch-top {
  0% { opacity: 0; }
  9.5% { opacity: 1; }
  48.5%, 100% { opacity: 0; }
}
@keyframes la-bookmark-off-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  .5%, 11% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  31% { transform: scaleY(.42); opacity: 1; animation-timing-function: ease-in-out; }
  38% { transform: scaleY(.4); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-off-patch-side {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  4.5% { transform: none; opacity: 1; }
  11% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  31% { transform: scaleY(.42); opacity: 1; animation-timing-function: ease-in-out; }
  38% { transform: scaleY(.4); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.5% { transform: scaleY(.995); opacity: 1; animation-timing-function: steps(1, end); }
  51%, 100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-off-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  .5%, 11% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  31% { transform: translateY(-8.7px); opacity: 1; animation-timing-function: ease-in-out; }
  38% { transform: translateY(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-off-thud {
  0%, 51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: scale(1.05, .86); animation-timing-function: ease-in-out; }
  58% { transform: scale(1.04, .88); animation-timing-function: ease-in-out; }
  62% { transform: scale(1.05, .86); animation-timing-function: ease-in-out; }
  66% { transform: scale(1.04, .875); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-off .la-bookmark-off__thud, .la-bookmark-off .la-bookmark-off__ribbon, .la-bookmark-off .la-bookmark-off__fx-top, .la-bookmark-off .la-bookmark-off__fx-sides, .la-bookmark-off .la-bookmark-off__fx-fork, .la-bookmark-off .la-bookmark-off__fx-patch-top, .la-bookmark-off .la-bookmark-off__fx-patch-side, .la-bookmark-off .la-bookmark-off__slash { animation: none !important; } }
`

export function BookmarkOffIcon({ size = 24, animate, className, ...props }: BookmarkOffIconProps) {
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
      className={`la-bookmark-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bookmark-off__thud">
        <g className="la-bookmark-off__ribbon">
          <path d="M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5" />
          <path d="M8.656 3H17a2 2 0 0 1 2 2v8.344" />
        </g>
        <g className="la-bookmark-off__stand">
          <path className="la-bookmark-off__fx-top" d="M8.656 3H17a2 2 0 0 1 2 2" />
          <path className="la-bookmark-off__fx-patch-top" d="M5 5a2 2 0 0 1 2-2h1.656" />
          <path className="la-bookmark-off__fx-sides" d="M5 5v15M19 5v8.344" />
          <path className="la-bookmark-off__fx-patch-side" d="M19 13.344V20" />
          <path className="la-bookmark-off__fx-fork" d="M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <path className="la-bookmark-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BookmarkOffIcon
