import { type SVGProps, useId } from 'react'

export interface BookmarkOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not saved: the slash pulls back and the ribbon heals; it is drawn up short and drops back to its full length in
// solid ink like the other bookmarks, but the slash strikes right through it, and the ink drains out of the cut
// ribbon.
const css = `
.la-bookmark-off .la-bookmark-off__fx-whole, .la-bookmark-off .la-bookmark-off__fx-top, .la-bookmark-off .la-bookmark-off__fx-tail, .la-bookmark-off .la-bookmark-off__fx-ink, .la-bookmark-off .la-bookmark-off__fx-gap { opacity: 0; }
.la-bookmark-off:hover .la-bookmark-off__dip, .la-bookmark-off.la-on .la-bookmark-off__dip { animation: la-bookmark-off-dip 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__ride, .la-bookmark-off.la-on .la-bookmark-off__ride { animation: la-bookmark-off-ride 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-top, .la-bookmark-off.la-on .la-bookmark-off__fx-top { animation: la-bookmark-off-top 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-tail, .la-bookmark-off.la-on .la-bookmark-off__fx-tail { animation: la-bookmark-off-top 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-ink, .la-bookmark-off.la-on .la-bookmark-off__fx-ink { animation: la-bookmark-off-ink 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__wet, .la-bookmark-off.la-on .la-bookmark-off__wet { animation: la-bookmark-off-wet 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__cutribbon, .la-bookmark-off.la-on .la-bookmark-off__cutribbon { animation: la-bookmark-off-cutribbon 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-whole, .la-bookmark-off.la-on .la-bookmark-off__fx-whole { animation: la-bookmark-off-whole 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__slash, .la-bookmark-off.la-on .la-bookmark-off__slash { animation: la-bookmark-off-slash 1.15s both; }
.la-bookmark-off:hover .la-bookmark-off__fx-gap, .la-bookmark-off.la-on .la-bookmark-off__fx-gap { animation: la-bookmark-off-gap 1.15s both; }
@keyframes la-bookmark-off-dip {
  0%, 40.87% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.78% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.39%, 51.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.22% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.83%, 100% { transform: none; }
}
@keyframes la-bookmark-off-ride {
  0%, 12.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.83%, 33.04% { transform: translateY(-8.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.3%, 100% { transform: none; }
}
@keyframes la-bookmark-off-top {
  0% { opacity: 0; fill: transparent; animation-timing-function: steps(1, end); }
  12.17% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  33.04% { opacity: 1; fill: currentColor; animation-timing-function: steps(1, end); }
  41.74%, 100% { opacity: 0; fill: currentColor; }
}
@keyframes la-bookmark-off-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41.74% { opacity: 1; animation-timing-function: steps(1, end); }
  85.22%, 100% { opacity: 0; }
}
@keyframes la-bookmark-off-wet {
  0%, 60.87% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  85.22% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  85.39%, 100% { transform: none; }
}
@keyframes la-bookmark-off-cutribbon {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.83% { opacity: 0; animation-timing-function: steps(1, end); }
  51.3%, 100% { opacity: 1; }
}
@keyframes la-bookmark-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; animation-timing-function: steps(1, end); }
  12.17% { opacity: 0; animation-timing-function: steps(1, end); }
  41.74% { opacity: 1; animation-timing-function: steps(1, end); }
  51.3%, 100% { opacity: 0; }
}
@keyframes la-bookmark-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10.87% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.3%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bookmark-off-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.96% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-off .la-bookmark-off__dip, .la-bookmark-off .la-bookmark-off__ride, .la-bookmark-off .la-bookmark-off__fx-top, .la-bookmark-off .la-bookmark-off__fx-tail, .la-bookmark-off .la-bookmark-off__fx-ink, .la-bookmark-off .la-bookmark-off__wet, .la-bookmark-off .la-bookmark-off__cutribbon, .la-bookmark-off .la-bookmark-off__fx-whole, .la-bookmark-off .la-bookmark-off__slash, .la-bookmark-off .la-bookmark-off__fx-gap { animation: none !important; } }
`

export function BookmarkOffIcon({ size = 24, animate, className, ...props }: BookmarkOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-bookmark-off-under-${uid}`
  const levelId = `la-bookmark-off-level-${uid}`
  const gapId = `la-bookmark-off-gap-${uid}`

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
      <defs>
        <clipPath id={underId}>
          <path d="M0 7h24v18H0z" />
        </clipPath>
        <clipPath id={levelId}>
          <path className="la-bookmark-off__wet" d="M0 2h24v22H0z" />
        </clipPath>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-bookmark-off__fx-gap" stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-bookmark-off__dip">
        <g className="la-bookmark-off__cutribbon">
          <path d="M19 19v1a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5" />
          <path d="M8.656 3H17a2 2 0 0 1 2 2v8.344" />
        </g>
        <path className="la-bookmark-off__fx-whole" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <path className="la-bookmark-off__fx-top" d="M5 7.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2.5" />
        <g clipPath={`url(#${underId})`}>
          <g className="la-bookmark-off__ride">
            <path className="la-bookmark-off__fx-tail" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <g mask={`url(#${gapId})`}>
          <g clipPath={`url(#${levelId})`}>
            <path className="la-bookmark-off__fx-ink" fill="currentColor" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <path className="la-bookmark-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default BookmarkOffIcon
