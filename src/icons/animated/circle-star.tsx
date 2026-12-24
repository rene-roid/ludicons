import { type SVGProps, useId } from 'react'

export interface CircleStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Star power: a solid star bursts out of the middle and keeps growing until it has filled the whole ring, a white
// one bursts out of that and shines there, then it grows past the rim too and the plain star turns up in its wake:
// star after star, twisting as they come. The fx stars are cut by the ring.
const css = `
.la-circle-star .la-circle-star__star, .la-circle-star .la-circle-star__fx-ink, .la-circle-star .la-circle-star__fx-hole { transform-box: view-box; transform-origin: 12px 12.1px; }
.la-circle-star .la-circle-star__fx-ink, .la-circle-star .la-circle-star__fx-hole { opacity: 0; }
.la-circle-star:hover .la-circle-star__fx-ink, .la-circle-star.la-on .la-circle-star__fx-ink { animation: la-circle-star-ink 1.3s both; }
.la-circle-star:hover .la-circle-star__fx-hole, .la-circle-star.la-on .la-circle-star__fx-hole { animation: la-circle-star-hole 1.3s both; }
.la-circle-star:hover .la-circle-star__star, .la-circle-star.la-on .la-circle-star__star { animation: la-circle-star-star 1.3s both; }
@keyframes la-circle-star-ink {
  0% { opacity: 0; transform: rotate(-72deg) scale(0.05); animation-timing-function: steps(1, end); }
  2.31% { opacity: 1; transform: rotate(-72deg) scale(0.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.69% { opacity: 1; transform: rotate(0deg) scale(1); animation-timing-function: linear; }
  20.77% { opacity: 1; transform: rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  38.46% { opacity: 1; transform: rotate(72deg) scale(4.9); animation-timing-function: steps(1, end); }
  86.92%, 100% { opacity: 0; transform: rotate(72deg) scale(4.9); }
}
@keyframes la-circle-star-hole {
  0% { opacity: 0; transform: rotate(-72deg) scale(0.05); animation-timing-function: steps(1, end); }
  32.31% { opacity: 1; transform: rotate(-72deg) scale(0.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.77% { opacity: 1; transform: rotate(0deg) scale(1.55); animation-timing-function: linear; }
  64.62% { opacity: 1; transform: rotate(0deg) scale(1.55); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  86.15% { opacity: 1; transform: rotate(72deg) scale(4.9); animation-timing-function: steps(1, end); }
  86.92%, 100% { opacity: 0; transform: rotate(72deg) scale(4.9); }
}
@keyframes la-circle-star-star {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  30.77% { opacity: 0; transform: rotate(-72deg) scale(.1); animation-timing-function: steps(1, end); }
  71.54% { opacity: 1; transform: rotate(-72deg) scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.38%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-star .la-circle-star__fx-ink, .la-circle-star .la-circle-star__fx-hole, .la-circle-star .la-circle-star__star { animation: none !important; } }
`

export function CircleStarIcon({ size = 24, animate, className, ...props }: CircleStarIconProps) {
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
      className={`la-circle-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-circle-star-ring-${uid}`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <mask id={`la-circle-star-hole-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-circle-star__fx-hole" fill="#000" stroke="none" d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g clipPath={`url(#la-circle-star-ring-${uid})`}>
        <g mask={`url(#la-circle-star-hole-${uid})`}>
          <path className="la-circle-star__fx-ink" fill="currentColor" stroke="none" d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        </g>
      </g>
      <path className="la-circle-star__star" d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
    </svg>
  )
}

export default CircleStarIcon
