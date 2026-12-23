import { useId, type SVGProps } from 'react'

export interface GitCompareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swapped for comparison: the two commits draw back a little, then race round the loop their lines make and trade
// places, each stopping where the other was (the icon is the same half a turn round, so nothing jumps at the end).
// Each rides the loop with offset-path; a mask riding with it keeps the lines out of it.
const css = `
.la-git-compare .la-git-compare__a { offset-path: path('M6 9V6H16A2 2 0 0 1 18 8V18'); offset-rotate: 0deg; offset-anchor: 6px 6px; transform-box: view-box; transform-origin: 6px 6px; }
.la-git-compare .la-git-compare__a { offset-distance: 3px; }
.la-git-compare .la-git-compare__b { offset-path: path('M18 15V18H8A2 2 0 0 1 6 16V6'); offset-rotate: 0deg; offset-anchor: 18px 18px; transform-box: view-box; transform-origin: 18px 18px; }
.la-git-compare .la-git-compare__b { offset-distance: 3px; }
.la-git-compare:hover .la-git-compare__a, .la-git-compare.la-on .la-git-compare__a { animation: la-git-compare-swap 0.95s both; }
.la-git-compare:hover .la-git-compare__b, .la-git-compare.la-on .la-git-compare__b { animation: la-git-compare-swap 0.95s both; }
@keyframes la-git-compare-swap {
  0% { offset-distance: 3px; animation-timing-function: ease-in-out; }
  16% { offset-distance: 1.2px; animation-timing-function: cubic-bezier(.4, .1, .5, 1); }
  84%, 100% { offset-distance: 26.142px; }
}
@media (prefers-reduced-motion: reduce) { .la-git-compare .la-git-compare__a, .la-git-compare .la-git-compare__b { animation: none !important; } }
`

export function GitCompareIcon({ size = 24, animate, className, ...props }: GitCompareIconProps) {
  const mask = `la-git-compare-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-compare${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-compare__a" cx="6" cy="6" r="2.9" fill="#000" stroke="none" />
          <circle className="la-git-compare__b" cx="18" cy="18" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path d="M13 6h3a2 2 0 0 1 2 2v7" />
        <path d="M11 18H8a2 2 0 0 1-2-2V9" />
      </g>
      <circle className="la-git-compare__b" cx="18" cy="18" r="3" />
      <circle className="la-git-compare__a" cx="6" cy="6" r="3" />
    </svg>
  )
}

export default GitCompareIcon
