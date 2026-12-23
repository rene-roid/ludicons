import { useId, type SVGProps } from 'react'

export interface SquareBookmarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down, like the bookmarks: the ribbon is drawn up into the top edge until only its forked tail shows, hangs a beat,
// then drops right down the page, twice as long, and slides back up to its mark.
// The ribbon runs on above the top edge (stand-in sides) and is clipped at that edge, so sliding it changes its length.
const css = `
.la-square-bookmark .la-square-bookmark__fx-sides { opacity: 0; }
.la-square-bookmark:hover .la-square-bookmark__ribbon, .la-square-bookmark.la-on .la-square-bookmark__ribbon { animation: la-square-bookmark-drop 1.1s both; }
.la-square-bookmark:hover .la-square-bookmark__fx-sides, .la-square-bookmark.la-on .la-square-bookmark__fx-sides { animation: la-square-bookmark-show 1.1s steps(1, end) both; }
@keyframes la-square-bookmark-show {
  0% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-square-bookmark-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 30% { transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 58% { transform: translateY(6.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-bookmark .la-square-bookmark__ribbon, .la-square-bookmark .la-square-bookmark__fx-sides { animation: none !important; } }
`

export function SquareBookmarkIcon({ size = 24, animate, className, ...props }: SquareBookmarkIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-square-bookmark-edge-${uid}`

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
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g className="la-square-bookmark__ribbon">
          <path d="M11 3v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834a.25.25 0 0 0 .406-.195V3" />
          <path className="la-square-bookmark__fx-sides" d="M11 3V-6M17 3V-6" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareBookmarkIcon
