import type { SVGProps } from 'react'

export interface TagXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hanging by its hole: the tag drops and swings down while the X comes loose onto the paper, keeping upright; swinging back up, it
// flings the X out to its place, and the hit knocks the tag down a little on its string.
const css = `
.la-tag-x__tag { transform-box: view-box; transform-origin: 7.5px 7.5px; }
.la-tag-x__upright { transform-box: view-box; transform-origin: 19px 13px; }
.la-tag-x:hover .la-tag-x__tag, .la-tag-x.la-on .la-tag-x__tag { animation: la-tag-x-swing 1.1s linear both; }
.la-tag-x:hover .la-tag-x__symbol, .la-tag-x.la-on .la-tag-x__symbol { animation: la-tag-x-fling 1.1s linear both; }
.la-tag-x:hover .la-tag-x__upright, .la-tag-x.la-on .la-tag-x__upright { animation: la-tag-x-upright 1.1s linear both; }
@keyframes la-tag-x-upright {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 34% { transform: rotate(-41deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  54%, 100% { transform: none; }
}
@keyframes la-tag-x-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 34% { transform: translate(.4px, .25px) rotate(41deg) scale(.955); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  54% { transform: none; }
  62%, 67% { transform: rotate(7deg); animation-timing-function: ease-out; }
  88%, 100% { transform: none; }
}
@keyframes la-tag-x-fling {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 44% { transform: translate(-6.5px, -.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tag-x .la-tag-x__tag, .la-tag-x .la-tag-x__symbol, .la-tag-x .la-tag-x__upright { animation: none !important; } }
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
      <g className="la-tag-x__tag">
        <path d="m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.43 2.43 0 0 0 3.42 0l1.79-1.79" />
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <g className="la-tag-x__symbol">
          <g className="la-tag-x__upright">
            <path d="m16.5 10.5 5 5" />
            <path d="m21.5 10.5-5 5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TagXIcon
