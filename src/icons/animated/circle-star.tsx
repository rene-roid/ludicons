import { type SVGProps, useId } from 'react'

export interface CircleStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Marked as a favourite: the star is pressed in tight, springs back filling with solid ink from its bottom points to
// its tip, shines for a beat, and the ink drains away again.
const css = `
.la-circle-star .la-circle-star__star { transform-box: view-box; transform-origin: 12px 12.4px; }
.la-circle-star .la-circle-star__fx-ink { opacity: 0; }
.la-circle-star:hover .la-circle-star__star, .la-circle-star.la-on .la-circle-star__star { animation: la-circle-star-star 0.98s both; }
.la-circle-star:hover .la-circle-star__fx-ink, .la-circle-star.la-on .la-circle-star__fx-ink { animation: la-circle-star-ink 0.98s both; }
.la-circle-star:hover .la-circle-star__level, .la-circle-star.la-on .la-circle-star__level { animation: la-circle-star-level 0.98s both; }
@keyframes la-circle-star-star {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.35%, 21.43% { transform: scale(0.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.86%, 61.22% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.76%, 100% { transform: none; }
}
@keyframes la-circle-star-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.35% { opacity: 1; animation-timing-function: steps(1, end); }
  96.12%, 100% { opacity: 0; }
}
@keyframes la-circle-star-level {
  0% { transform: translate(0px, 11px); animation-timing-function: linear; }
  19.39% { transform: translate(0px, 9.5px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  42.86%, 63.27% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { transform: translate(0px, 11.5px); animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-star .la-circle-star__star, .la-circle-star .la-circle-star__fx-ink, .la-circle-star .la-circle-star__level { animation: none !important; } }
`

export function CircleStarIcon({ size = 24, animate, className, ...props }: CircleStarIconProps) {
  const id = `la-circle-star-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-full`}>
          <path className="la-circle-star__level" d="M5 6h14v12H5z" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-star__star">
        <path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        <g clipPath={`url(#${id}-full)`}>
          <path className="la-circle-star__fx-ink" fill="currentColor" d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        </g>
      </g>
    </svg>
  )
}

export default CircleStarIcon
