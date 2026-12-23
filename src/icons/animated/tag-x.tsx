import type { SVGProps } from 'react'

export interface TagXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Removed: the X is lifted off and slams back down on the tag's edge, and the blow makes the outline whip back round
// both ways into its corner until the tag and its hole are gone and only the X is left; then a new one runs out.
const css = `
.la-tag-x .la-tag-x__symbol { transform-box: view-box; transform-origin: 19px 13px; }
.la-tag-x .la-tag-x__hole { transform-box: view-box; transform-origin: 7.5px 7.5px; }
.la-tag-x:hover .la-tag-x__symbol, .la-tag-x.la-on .la-tag-x__symbol { animation: la-tag-x-slam 1.15s both; }
.la-tag-x:hover .la-tag-x__outline, .la-tag-x.la-on .la-tag-x__outline { animation: la-tag-x-unravel 1.15s both; }
.la-tag-x:hover .la-tag-x__hole, .la-tag-x.la-on .la-tag-x__hole { animation: la-tag-x-hole 1.15s both; }
@keyframes la-tag-x-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 19% { transform: translate(-.6px, -3px) rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 32% { transform: translate(0, 1px); animation-timing-function: ease-in-out; }
  44%, 100% { transform: none; }
}
@keyframes la-tag-x-unravel {
  0%, 27% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.42; animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.42; animation-timing-function: steps(1, end); }
  57% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.42; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-tag-x-hole {
  0%, 42% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  49.1% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tag-x .la-tag-x__symbol, .la-tag-x .la-tag-x__outline, .la-tag-x .la-tag-x__hole { animation: none !important; } }
`

export function TagXIcon({ size = 24, animate, className, ...props }: TagXIconProps) {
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
      className={`la-tag-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-tag-x__outline" pathLength={1} d="m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79-1.79" />
      <g className="la-tag-x__symbol">
        <path d="m16.5 10.5 5 5" />
        <path d="m21.5 10.5-5 5" />
      </g>
      <circle className="la-tag-x__hole" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
    </svg>
  )
}

export default TagXIcon
