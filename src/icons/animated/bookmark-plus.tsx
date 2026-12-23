import { type SVGProps, useId } from 'react'

export interface BookmarkPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ribbon is drawn up short, then drops back to its full length, saved: solid ink from top to tail (shared by
// the bookmarks). Added: the plus is pressed into it, white on the ink, with a firm push, and the ink runs back out
// through the tail.
const css = `
.la-bookmark-plus .la-bookmark-plus__fx-top, .la-bookmark-plus .la-bookmark-plus__fx-tail, .la-bookmark-plus .la-bookmark-plus__fx-ink { opacity: 0; }
.la-bookmark-plus .la-bookmark-plus__plus { transform-box: view-box; transform-origin: 12px 10px; }
.la-bookmark-plus:hover .la-bookmark-plus__dip, .la-bookmark-plus.la-on .la-bookmark-plus__dip { animation: la-bookmark-plus-dip 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__ribbon, .la-bookmark-plus.la-on .la-bookmark-plus__ribbon { animation: la-bookmark-plus-ribbon 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__ride, .la-bookmark-plus.la-on .la-bookmark-plus__ride { animation: la-bookmark-plus-ride 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__fx-top, .la-bookmark-plus.la-on .la-bookmark-plus__fx-top { animation: la-bookmark-plus-top 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__fx-tail, .la-bookmark-plus.la-on .la-bookmark-plus__fx-tail { animation: la-bookmark-plus-top 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__fx-ink, .la-bookmark-plus.la-on .la-bookmark-plus__fx-ink { animation: la-bookmark-plus-ink 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__wet, .la-bookmark-plus.la-on .la-bookmark-plus__wet { animation: la-bookmark-plus-wet 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__symbol, .la-bookmark-plus.la-on .la-bookmark-plus__symbol { animation: la-bookmark-plus-symbol 1.15s both; }
.la-bookmark-plus:hover .la-bookmark-plus__plus, .la-bookmark-plus.la-on .la-bookmark-plus__plus { animation: la-bookmark-plus-plus 1.15s both; }
@keyframes la-bookmark-plus-dip {
  0%, 29.57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.09%, 48.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.22%, 100% { transform: none; }
}
@keyframes la-bookmark-plus-ribbon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.87% { opacity: 0; animation-timing-function: steps(1, end); }
  30.43%, 100% { opacity: 1; }
}
@keyframes la-bookmark-plus-ride {
  0%, 0.87% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.52%, 21.74% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 100% { transform: none; }
}
@keyframes la-bookmark-plus-top {
  0% { opacity: 0; fill: transparent; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  21.74% { opacity: 1; fill: currentColor; animation-timing-function: steps(1, end); }
  30.43%, 100% { opacity: 0; fill: currentColor; }
}
@keyframes la-bookmark-plus-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.43% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-bookmark-plus-wet {
  0%, 68.7% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  93.91% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  94.09%, 100% { transform: none; }
}
@keyframes la-bookmark-plus-symbol {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  21.74% { opacity: 0; animation-timing-function: steps(1, end); }
  86.96%, 100% { opacity: 1; }
}
@keyframes la-bookmark-plus-plus {
  0% { transform: none; animation-timing-function: steps(1, end); }
  21.74%, 40.87% { transform: scale(1.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.7% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-plus .la-bookmark-plus__dip, .la-bookmark-plus .la-bookmark-plus__ribbon, .la-bookmark-plus .la-bookmark-plus__ride, .la-bookmark-plus .la-bookmark-plus__fx-top, .la-bookmark-plus .la-bookmark-plus__fx-tail, .la-bookmark-plus .la-bookmark-plus__fx-ink, .la-bookmark-plus .la-bookmark-plus__wet, .la-bookmark-plus .la-bookmark-plus__symbol, .la-bookmark-plus .la-bookmark-plus__plus { animation: none !important; } }
`

export function BookmarkPlusIcon({ size = 24, animate, className, ...props }: BookmarkPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-bookmark-plus-under-${uid}`
  const levelId = `la-bookmark-plus-level-${uid}`
  const pageId = `la-bookmark-plus-page-${uid}`
  const cutId = `la-bookmark-plus-cut-${uid}`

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
      <defs>
        <clipPath id={underId}>
          <path d="M0 7h24v18H0z" />
        </clipPath>
        <clipPath id={levelId}>
          <path className="la-bookmark-plus__wet" d="M0 2h24v22H0z" />
        </clipPath>
        <clipPath id={pageId}>
          <path d="M0 5h24v20H0z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <g className="la-bookmark-plus__plus">
              <path d="M12 7v6" />
              <path d="M15 10H9" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-bookmark-plus__dip">
        <path className="la-bookmark-plus__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <path className="la-bookmark-plus__fx-top" d="M5 7.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5" />
        <g clipPath={`url(#${underId})`}>
          <g className="la-bookmark-plus__ride">
            <path className="la-bookmark-plus__fx-tail" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <g clipPath={`url(#${pageId})`}>
          <g className="la-bookmark-plus__ride">
            <g className="la-bookmark-plus__symbol">
              <g className="la-bookmark-plus__plus">
                <path d="M12 7v6" />
                <path d="M15 10H9" />
              </g>
            </g>
          </g>
        </g>
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${levelId})`}>
            <path className="la-bookmark-plus__fx-ink" fill="currentColor" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookmarkPlusIcon
