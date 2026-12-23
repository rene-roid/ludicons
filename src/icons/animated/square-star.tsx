import type { SVGProps } from 'react'

export interface SquareStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Starred: circle-star's rating in a square: the star is wound back until it hangs upside down, then it whirls upright and
// swells as it fills in solid from its middle out to its points; it holds, starred, then the light drains back into its
// middle and the star settles to its size. The fill is an `__fx` copy of the star with no stroke, under the outline. The square holds still.
const css = `
.la-square-star .la-square-star__star { transform-box: view-box; transform-origin: 12px 12.2px; }
.la-square-star .la-square-star__fx-fill { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-square-star:hover .la-square-star__star, .la-square-star.la-on .la-square-star__star { animation: la-square-star-tap 1.1s both; }
.la-square-star:hover .la-square-star__fx-fill, .la-square-star.la-on .la-square-star__fx-fill { animation: la-square-star-fill 1.1s both; }
@keyframes la-square-star-tap {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 22% { transform: rotate(-36deg) scale(.88); stroke-width: 2.2px; animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  44%, 64% { transform: rotate(0deg) scale(1.22); stroke-width: 1.7px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: rotate(0deg) scale(1); stroke-width: 2px; }
}
@keyframes la-square-star-fill {
  0%, 21% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 64% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  86%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-star .la-square-star__star, .la-square-star .la-square-star__fx-fill { animation: none !important; } }
`

export function SquareStarIcon({ size = 24, animate, className, ...props }: SquareStarIconProps) {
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
      className={`la-square-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <g className="la-square-star__star">
        <path className="la-square-star__fx-fill" fill="currentColor" stroke="none" d="M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        <path d="M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
      </g>
    </svg>
  )
}

export default SquareStarIcon
