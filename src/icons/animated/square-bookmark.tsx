import { type SVGProps, useId } from 'react'

export interface SquareBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marked: the ribbon is drawn up into the top edge until only its forked tail shows, then it drops right down the
// page in solid ink, twice as long, and jolts it, like the bookmarks; it slides back up to its mark and the ink
// runs out through the tail. The ribbon runs on above the edge and is clipped there, so that sliding it changes
// its length.
const css = `
.la-square-bookmark .la-square-bookmark__fx-sides, .la-square-bookmark .la-square-bookmark__fx-ink { opacity: 0; }
.la-square-bookmark:hover .la-square-bookmark__page, .la-square-bookmark.la-on .la-square-bookmark__page { animation: la-square-bookmark-page 1.2s both; }
.la-square-bookmark:hover .la-square-bookmark__ribbon, .la-square-bookmark.la-on .la-square-bookmark__ribbon { animation: la-square-bookmark-ribbon 1.2s both; }
.la-square-bookmark:hover .la-square-bookmark__fx-sides, .la-square-bookmark.la-on .la-square-bookmark__fx-sides { animation: la-square-bookmark-show-sides 1.2s both; }
.la-square-bookmark:hover .la-square-bookmark__fx-ink, .la-square-bookmark.la-on .la-square-bookmark__fx-ink { animation: la-square-bookmark-show-ink 1.2s both; }
.la-square-bookmark:hover .la-square-bookmark__level, .la-square-bookmark.la-on .la-square-bookmark__level { animation: la-square-bookmark-level 1.2s both; }
@keyframes la-square-bookmark-page {
  0% { transform: none; animation-timing-function: linear; }
  28.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.167%, 100% { transform: none; }
}
@keyframes la-square-bookmark-ribbon {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.833% { transform: translateY(-3.6px); animation-timing-function: linear; }
  20.833% { transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.167% { transform: translateY(6.8px); animation-timing-function: linear; }
  55% { transform: translateY(6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.667%, 100% { transform: none; }
}
@keyframes la-square-bookmark-show-sides {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.083% { opacity: 1; animation-timing-function: steps(1, end); }
  99.167%, 100% { opacity: 0; }
}
@keyframes la-square-bookmark-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.833% { opacity: 1; animation-timing-function: steps(1, end); }
  93.333%, 100% { opacity: 0; }
}
@keyframes la-square-bookmark-level {
  0% { transform: none; animation-timing-function: linear; }
  70% { transform: none; animation-timing-function: steps(1, end); }
  70.083% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  93.333% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  96.667%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-bookmark .la-square-bookmark__page, .la-square-bookmark .la-square-bookmark__ribbon, .la-square-bookmark .la-square-bookmark__fx-sides, .la-square-bookmark .la-square-bookmark__fx-ink, .la-square-bookmark .la-square-bookmark__level { animation: none !important; } }
`

export function SquareBookmarkIcon({ size = 24, animate, className, ...props }: SquareBookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-bookmark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-bookmark-edge-${uid}`}>
          <path d="M3 3h18v18H3z" />
        </clipPath>
        <clipPath id={`la-square-bookmark-level-${uid}`}>
          <path className="la-square-bookmark__level" d="M9-8h10v28H9z" />
        </clipPath>
      </defs>
      <g className="la-square-bookmark__page">
        <g clipPath={`url(#la-square-bookmark-edge-${uid})`}>
          <g className="la-square-bookmark__ribbon">
            <path d="M11 3v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V3" />
            <path className="la-square-bookmark__fx-sides" d="M11 3V-6M17 3V-6" />
            <g clipPath={`url(#la-square-bookmark-level-${uid})`}>
              <path className="la-square-bookmark__fx-ink" fill="currentColor" stroke="none" d="M11-6v9v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V3V-6z" />
            </g>
          </g>
        </g>
        <rect x="3" y="3" width="18" height="18" rx="2" />
      </g>
    </svg>
  )
}

export default SquareBookmarkIcon
