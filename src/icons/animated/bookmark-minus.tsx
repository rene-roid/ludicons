import { type SVGProps, useId } from 'react'

export interface BookmarkMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut short: the minus pulls itself in and shoots out to both edges, slicing right through the ribbon, and everything
// below it drops off. Then a fresh length falls out from under the cut and snaps taut, and the jolt swings its forked
// tail out once (the drop shared by the bookmarks). The cut ribbon is drawn by __fx stand-ins; the Lucide path takes
// over again at the end.
const css = `
.la-bookmark-minus { overflow: visible; }
.la-bookmark-minus .la-bookmark-minus__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-minus .la-bookmark-minus__minus { transform-box: view-box; transform-origin: 12px 10px; }
.la-bookmark-minus .la-bookmark-minus__fx-stub { opacity: 0; }
.la-bookmark-minus .la-bookmark-minus__fx-off { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-bookmark-minus .la-bookmark-minus__fx-sides { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-bookmark-minus .la-bookmark-minus__fx-fork { opacity: 0; }
.la-bookmark-minus:hover .la-bookmark-minus__sway, .la-bookmark-minus.la-on .la-bookmark-minus__sway { animation: la-bookmark-minus-sway 1.2s both; }
.la-bookmark-minus:hover .la-bookmark-minus__ribbon, .la-bookmark-minus.la-on .la-bookmark-minus__ribbon { animation: la-bookmark-minus-hide 1.2s steps(1, end) both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-stub, .la-bookmark-minus.la-on .la-bookmark-minus__fx-stub { animation: la-bookmark-minus-show 1.2s steps(1, end) both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-off, .la-bookmark-minus.la-on .la-bookmark-minus__fx-off { animation: la-bookmark-minus-fall 1.2s both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-sides, .la-bookmark-minus.la-on .la-bookmark-minus__fx-sides { animation: la-bookmark-minus-sides 1.2s both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-fork, .la-bookmark-minus.la-on .la-bookmark-minus__fx-fork { animation: la-bookmark-minus-fork 1.2s both; }
.la-bookmark-minus:hover .la-bookmark-minus__minus, .la-bookmark-minus.la-on .la-bookmark-minus__minus { animation: la-bookmark-minus-cut 1.2s both; }
@keyframes la-bookmark-minus-cut {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { transform: scaleX(.6); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83%, 46.67% { transform: scaleX(2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.5%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-hide {
  0% { opacity: 1; }
  15.83% { opacity: 0; }
  99.5%, 100% { opacity: 1; }
}
@keyframes la-bookmark-minus-show {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  99.5%, 100% { opacity: 0; }
}
@keyframes la-bookmark-minus-fall {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  37.5% { opacity: 1; transform: translateY(17px) rotate(16deg); animation-timing-function: steps(1, end); }
  37.58%, 100% { opacity: 0; transform: translateY(17px) rotate(16deg); }
}
@keyframes la-bookmark-minus-sides {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { opacity: 1; transform: scaleY(1.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bookmark-minus-fork {
  0% { opacity: 0; transform: translateY(-10px); animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { opacity: 1; transform: translateY(.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bookmark-minus-sway {
  0%, 57.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  92.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-minus .la-bookmark-minus__sway, .la-bookmark-minus .la-bookmark-minus__ribbon, .la-bookmark-minus .la-bookmark-minus__fx-stub, .la-bookmark-minus .la-bookmark-minus__fx-off, .la-bookmark-minus .la-bookmark-minus__fx-sides, .la-bookmark-minus .la-bookmark-minus__fx-fork, .la-bookmark-minus .la-bookmark-minus__minus { animation: none !important; } }
`

export function BookmarkMinusIcon({ size = 24, animate, className, ...props }: BookmarkMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const belowId = `la-bookmark-minus-below-${uid}`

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
      <defs>
        <clipPath id={belowId}>
          <rect x="0" y="10" width="24" height="24" />
        </clipPath>
      </defs>
      <g className="la-bookmark-minus__sway">
        <path className="la-bookmark-minus__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <path className="la-bookmark-minus__fx-stub" d="M5 10V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" />
        <g clipPath={`url(#${belowId})`}>
          <path className="la-bookmark-minus__fx-sides" d="M5 10v10M19 10v10" />
          <path className="la-bookmark-minus__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <path className="la-bookmark-minus__minus" d="M15 10H9" />
      </g>
      <path className="la-bookmark-minus__fx-off" d="M5 13h14v7a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20z" />
    </svg>
  )
}

export default BookmarkMinusIcon
