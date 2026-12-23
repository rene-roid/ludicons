import type { SVGProps } from 'react'

export interface GitCompareArrowsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Each side sends its arrow at the other: both arrows are drawn back along their lines to their own commit, then shot
// round the corner into the opposite commit, which is knocked back by the hit; all ease back.
// The heads ride the lines with offset-path and turn with them; the lines are cut to the heads by dash. A short __fx- shaft
// behind each head covers the stretch past the line's own end.
const css = `
.la-git-compare-arrows .la-git-compare-arrows__head-a { offset-path: path('M19 15V8A2 2 0 0 0 17 6H8'); offset-rotate: auto 180deg; offset-anchor: 12px 6px; transform-box: view-box; transform-origin: 12px 6px; }
.la-git-compare-arrows .la-git-compare-arrows__head-a { offset-distance: 15.142px; }
.la-git-compare-arrows .la-git-compare-arrows__fx-shaft-a { opacity: 0; }
.la-git-compare-arrows .la-git-compare-arrows__head-b { offset-path: path('M5 9V16A2 2 0 0 0 7 18H16'); offset-rotate: auto; offset-anchor: 12px 18px; transform-box: view-box; transform-origin: 12px 18px; }
.la-git-compare-arrows .la-git-compare-arrows__head-b { offset-distance: 15.142px; }
.la-git-compare-arrows .la-git-compare-arrows__fx-shaft-b { opacity: 0; }
.la-git-compare-arrows:hover .la-git-compare-arrows__head-a, .la-git-compare-arrows.la-on .la-git-compare-arrows__head-a { animation: la-git-compare-arrows-shoot 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__line-a, .la-git-compare-arrows.la-on .la-git-compare-arrows__line-a { animation: la-git-compare-arrows-line 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__fx-shaft-a, .la-git-compare-arrows.la-on .la-git-compare-arrows__fx-shaft-a { animation: la-git-compare-arrows-shaft 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__node-a, .la-git-compare-arrows.la-on .la-git-compare-arrows__node-a { animation: la-git-compare-arrows-hit-a 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__head-b, .la-git-compare-arrows.la-on .la-git-compare-arrows__head-b { animation: la-git-compare-arrows-shoot 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__line-b, .la-git-compare-arrows.la-on .la-git-compare-arrows__line-b { animation: la-git-compare-arrows-line 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__fx-shaft-b, .la-git-compare-arrows.la-on .la-git-compare-arrows__fx-shaft-b { animation: la-git-compare-arrows-shaft 1s both; }
.la-git-compare-arrows:hover .la-git-compare-arrows__node-b, .la-git-compare-arrows.la-on .la-git-compare-arrows__node-b { animation: la-git-compare-arrows-hit-b 1s both; }
@keyframes la-git-compare-arrows-shoot {
  0%, 3% { offset-distance: 15.142px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 38% { offset-distance: 6px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  53% { offset-distance: 17.142px; animation-timing-function: ease-out; }
  57%, 64% { offset-distance: 18.042px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { offset-distance: 15.142px; }
}
@keyframes la-git-compare-arrows-line {
  0%, 3% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 38% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.65; animation-timing-function: linear; }
  40.35% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.6356; animation-timing-function: linear; }
  42.7% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5921; animation-timing-function: linear; }
  45.05% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.5185; animation-timing-function: linear; }
  47.4% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.4115; animation-timing-function: linear; }
  49.75% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.2401; animation-timing-function: linear; }
  52.1%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-git-compare-arrows-shaft {
  0%, 51.1% { opacity: 0; animation-timing-function: steps(1, end); }
  51.2%, 87.9% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-git-compare-arrows-hit-a {
  0%, 53% { transform: none; animation-timing-function: ease-out; }
  57%, 64% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-git-compare-arrows-hit-b {
  0%, 53% { transform: none; animation-timing-function: ease-out; }
  57%, 64% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-git-compare-arrows .la-git-compare-arrows__head-a, .la-git-compare-arrows .la-git-compare-arrows__line-a, .la-git-compare-arrows .la-git-compare-arrows__fx-shaft-a, .la-git-compare-arrows .la-git-compare-arrows__node-a, .la-git-compare-arrows .la-git-compare-arrows__head-b, .la-git-compare-arrows .la-git-compare-arrows__line-b, .la-git-compare-arrows .la-git-compare-arrows__fx-shaft-b, .la-git-compare-arrows .la-git-compare-arrows__node-b { animation: none !important; } }
`

export function GitCompareArrowsIcon({ size = 24, animate, className, ...props }: GitCompareArrowsIconProps) {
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
      className={`la-git-compare-arrows${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-git-compare-arrows__node-a" cx="5" cy="6" r="3" />
      <path className="la-git-compare-arrows__line-a" pathLength={1} d="M12 6h5a2 2 0 0 1 2 2v7" />
      <g className="la-git-compare-arrows__head-a">
        <path d="m15 9-3-3 3-3" />
        <path className="la-git-compare-arrows__fx-shaft-a" d="M12 6h3" />
      </g>
      <circle className="la-git-compare-arrows__node-b" cx="19" cy="18" r="3" />
      <path className="la-git-compare-arrows__line-b" pathLength={1} d="M12 18H7a2 2 0 0 1-2-2V9" />
      <g className="la-git-compare-arrows__head-b">
        <path d="m9 15 3 3-3 3" />
        <path className="la-git-compare-arrows__fx-shaft-b" d="M12 18H9" />
      </g>
    </svg>
  )
}

export default GitCompareArrowsIcon
