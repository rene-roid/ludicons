import type { SVGProps } from 'react'

export interface CircleStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Starred: the star is tapped: it is pushed down and tipped back, and as it springs back upright it fills in solid
// from its middle out to its points, like a rating being given; it holds, starred, then the fill drains back into its
// middle. The fill is an `__fx` copy of the star with no stroke, under the outline, so at full size its edge hides
// inside the outline's stroke. The ring holds still.
const css = `
.la-circle-star .la-circle-star__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-star .la-circle-star__fx-fill { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-circle-star:hover .la-circle-star__star, .la-circle-star.la-on .la-circle-star__star { animation: la-circle-star-tap 1.1s both; }
.la-circle-star:hover .la-circle-star__fx-fill, .la-circle-star.la-on .la-circle-star__fx-fill { animation: la-circle-star-fill 1.1s both; }
@keyframes la-circle-star-tap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: translateY(1.2px) rotate(-14deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@keyframes la-circle-star-fill {
  0%, 21% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 68% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  86%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-star .la-circle-star__star, .la-circle-star .la-circle-star__fx-fill { animation: none !important; } }
`

export function CircleStarIcon({ size = 24, animate, className, ...props }: CircleStarIconProps) {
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
      className={`la-circle-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-star__star">
        <path className="la-circle-star__fx-fill" fill="currentColor" stroke="none" d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        <path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
      </g>
    </svg>
  )
}

export default CircleStarIcon
