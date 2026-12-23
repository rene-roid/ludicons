import { type SVGProps, useId } from 'react'

export interface BookmarkCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ribbon is drawn up short, then drops back to its full length, saved: solid ink from top to tail (shared by
// the bookmarks). Once it has landed the check is flicked on in white, and the ink runs back out through the tail.
const css = `
.la-bookmark-check .la-bookmark-check__fx-top, .la-bookmark-check .la-bookmark-check__fx-tail, .la-bookmark-check .la-bookmark-check__fx-ink { opacity: 0; }
.la-bookmark-check:hover .la-bookmark-check__dip, .la-bookmark-check.la-on .la-bookmark-check__dip { animation: la-bookmark-check-dip 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__ribbon, .la-bookmark-check.la-on .la-bookmark-check__ribbon { animation: la-bookmark-check-ribbon 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__ride, .la-bookmark-check.la-on .la-bookmark-check__ride { animation: la-bookmark-check-ride 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__fx-top, .la-bookmark-check.la-on .la-bookmark-check__fx-top { animation: la-bookmark-check-top 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__fx-tail, .la-bookmark-check.la-on .la-bookmark-check__fx-tail { animation: la-bookmark-check-top 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__fx-ink, .la-bookmark-check.la-on .la-bookmark-check__fx-ink { animation: la-bookmark-check-ink 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__wet, .la-bookmark-check.la-on .la-bookmark-check__wet { animation: la-bookmark-check-wet 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__symbol, .la-bookmark-check.la-on .la-bookmark-check__symbol { animation: la-bookmark-check-symbol 1.15s both; }
.la-bookmark-check:hover .la-bookmark-check__tick, .la-bookmark-check.la-on .la-bookmark-check__tick { animation: la-bookmark-check-tick 1.15s both; }
@keyframes la-bookmark-check-dip {
  0%, 29.57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.09%, 100% { transform: none; }
}
@keyframes la-bookmark-check-ribbon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.87% { opacity: 0; animation-timing-function: steps(1, end); }
  30.43%, 100% { opacity: 1; }
}
@keyframes la-bookmark-check-ride {
  0%, 0.87% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.52%, 21.74% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 100% { transform: none; }
}
@keyframes la-bookmark-check-top {
  0% { opacity: 0; fill: transparent; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  21.74% { opacity: 1; fill: currentColor; animation-timing-function: steps(1, end); }
  30.43%, 100% { opacity: 0; fill: currentColor; }
}
@keyframes la-bookmark-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.43% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-bookmark-check-wet {
  0%, 68.7% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  93.91% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  94.09%, 100% { transform: none; }
}
@keyframes la-bookmark-check-symbol {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  21.74% { opacity: 0; animation-timing-function: steps(1, end); }
  86.96%, 100% { opacity: 1; }
}
@keyframes la-bookmark-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.74%, 37.39% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.09%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-check .la-bookmark-check__dip, .la-bookmark-check .la-bookmark-check__ribbon, .la-bookmark-check .la-bookmark-check__ride, .la-bookmark-check .la-bookmark-check__fx-top, .la-bookmark-check .la-bookmark-check__fx-tail, .la-bookmark-check .la-bookmark-check__fx-ink, .la-bookmark-check .la-bookmark-check__wet, .la-bookmark-check .la-bookmark-check__symbol, .la-bookmark-check .la-bookmark-check__tick { animation: none !important; } }
`

export function BookmarkCheckIcon({ size = 24, animate, className, ...props }: BookmarkCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-bookmark-check-under-${uid}`
  const levelId = `la-bookmark-check-level-${uid}`
  const pageId = `la-bookmark-check-page-${uid}`
  const cutId = `la-bookmark-check-cut-${uid}`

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
      className={`la-bookmark-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={underId}>
          <path d="M0 7h24v18H0z" />
        </clipPath>
        <clipPath id={levelId}>
          <path className="la-bookmark-check__wet" d="M0 2h24v22H0z" />
        </clipPath>
        <clipPath id={pageId}>
          <path d="M0 5h24v20H0z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <path className="la-bookmark-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
          </g>
        </mask>
      </defs>
      <g className="la-bookmark-check__dip">
        <path className="la-bookmark-check__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <path className="la-bookmark-check__fx-top" d="M5 7.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5" />
        <g clipPath={`url(#${underId})`}>
          <g className="la-bookmark-check__ride">
            <path className="la-bookmark-check__fx-tail" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <g clipPath={`url(#${pageId})`}>
          <g className="la-bookmark-check__ride">
            <g className="la-bookmark-check__symbol">
              <path className="la-bookmark-check__tick" pathLength={1} d="m9 10 2 2 4-4" />
            </g>
          </g>
        </g>
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${levelId})`}>
            <path className="la-bookmark-check__fx-ink" fill="currentColor" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookmarkCheckIcon
