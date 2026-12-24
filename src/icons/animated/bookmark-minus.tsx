import { type SVGProps, useId } from 'react'

export interface BookmarkMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ribbon is drawn up short, then drops back to its full length, saved: solid ink from top to tail (shared by
// the bookmarks). Taken away: the minus pulls itself in and shoots out to both edges, white on the ink, cutting it
// in two, and first the lower half drops out through the tail, then the upper half falls after it.
const css = `
.la-bookmark-minus .la-bookmark-minus__fx-top, .la-bookmark-minus .la-bookmark-minus__fx-tail, .la-bookmark-minus .la-bookmark-minus__fx-ink { opacity: 0; }
.la-bookmark-minus .la-bookmark-minus__minus { transform-box: view-box; transform-origin: 12px 10px; }
.la-bookmark-minus:hover .la-bookmark-minus__dip, .la-bookmark-minus.la-on .la-bookmark-minus__dip { animation: la-bookmark-minus-dip 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__ribbon, .la-bookmark-minus.la-on .la-bookmark-minus__ribbon { animation: la-bookmark-minus-ribbon 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__ride, .la-bookmark-minus.la-on .la-bookmark-minus__ride { animation: la-bookmark-minus-ride 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-top, .la-bookmark-minus.la-on .la-bookmark-minus__fx-top { animation: la-bookmark-minus-top 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-tail, .la-bookmark-minus.la-on .la-bookmark-minus__fx-tail { animation: la-bookmark-minus-top 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__fx-ink, .la-bookmark-minus.la-on .la-bookmark-minus__fx-ink { animation: la-bookmark-minus-ink 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__low, .la-bookmark-minus.la-on .la-bookmark-minus__low { animation: la-bookmark-minus-low 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__high, .la-bookmark-minus.la-on .la-bookmark-minus__high { animation: la-bookmark-minus-high 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__symbol, .la-bookmark-minus.la-on .la-bookmark-minus__symbol { animation: la-bookmark-minus-symbol 1.15s both; }
.la-bookmark-minus:hover .la-bookmark-minus__minus, .la-bookmark-minus.la-on .la-bookmark-minus__minus { animation: la-bookmark-minus-minus 1.15s both; }
@keyframes la-bookmark-minus-dip {
  0%, 29.57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.09%, 51.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.22% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-ribbon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.87% { opacity: 0; animation-timing-function: steps(1, end); }
  30.43%, 100% { opacity: 1; }
}
@keyframes la-bookmark-minus-ride {
  0%, 0.87% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.52%, 21.74% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-top {
  0% { opacity: 0; fill: transparent; animation-timing-function: steps(1, end); }
  0.87% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  21.74% { opacity: 1; fill: currentColor; animation-timing-function: steps(1, end); }
  30.43%, 100% { opacity: 0; fill: currentColor; }
}
@keyframes la-bookmark-minus-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.43% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-bookmark-minus-low {
  0%, 59.13% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.17% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  94.78%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-high {
  0%, 70.43% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.04% { transform: translateY(23px); animation-timing-function: steps(1, end); }
  94.78%, 100% { transform: none; }
}
@keyframes la-bookmark-minus-symbol {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  21.74% { opacity: 0; animation-timing-function: steps(1, end); }
  83.48%, 100% { opacity: 1; }
}
@keyframes la-bookmark-minus-minus {
  0%, 37.39% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.35% { transform: scaleX(.45); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.3%, 72.17% { transform: scaleX(2.3); animation-timing-function: steps(1, end); }
  83.48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-minus .la-bookmark-minus__dip, .la-bookmark-minus .la-bookmark-minus__ribbon, .la-bookmark-minus .la-bookmark-minus__ride, .la-bookmark-minus .la-bookmark-minus__fx-top, .la-bookmark-minus .la-bookmark-minus__fx-tail, .la-bookmark-minus .la-bookmark-minus__fx-ink, .la-bookmark-minus .la-bookmark-minus__low, .la-bookmark-minus .la-bookmark-minus__high, .la-bookmark-minus .la-bookmark-minus__symbol, .la-bookmark-minus .la-bookmark-minus__minus { animation: none !important; } }
`

export function BookmarkMinusIcon({ size = 24, animate, className, ...props }: BookmarkMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-bookmark-minus-under-${uid}`
  const halvesId = `la-bookmark-minus-halves-${uid}`
  const pageId = `la-bookmark-minus-page-${uid}`
  const cutId = `la-bookmark-minus-cut-${uid}`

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
        <clipPath id={underId}>
          <path d="M0 7h24v18H0z" />
        </clipPath>
        <clipPath id={halvesId}>
          <path className="la-bookmark-minus__low" d="M0 10h24v14H0z" />
          <path className="la-bookmark-minus__high" d="M0 1h24v9.1H0z" />
        </clipPath>
        <clipPath id={pageId}>
          <path d="M0 5h24v20H0z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-bookmark-minus__minus" stroke="#000" d="M15 10H9" />
        </mask>
      </defs>
      <g className="la-bookmark-minus__dip">
        <path className="la-bookmark-minus__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <path className="la-bookmark-minus__fx-top" d="M5 7.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5" />
        <g clipPath={`url(#${underId})`}>
          <g className="la-bookmark-minus__ride">
            <path className="la-bookmark-minus__fx-tail" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <g clipPath={`url(#${pageId})`}>
          <g className="la-bookmark-minus__ride">
            <path className="la-bookmark-minus__symbol" d="M15 10H9" />
          </g>
        </g>
        <g mask={`url(#${cutId})`}>
          <g clipPath={`url(#${halvesId})`}>
            <path className="la-bookmark-minus__fx-ink" fill="currentColor" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookmarkMinusIcon
