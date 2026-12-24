import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UserRoundStarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Promoted to star: the star leaps up spinning and slams into its place, and from there the person fills in solid,
// star and all, with rays bursting round the head; then the shine is drawn back into the star.
const css = `
.la-user-round-star .la-user-round-star__fx-hollow { transform-box: view-box; transform-origin: 17px 17.3px; transform: scale(0); }
.la-user-round-star .la-user-round-star__star { transform-box: view-box; transform-origin: 17px 17.3px; }
.la-user-round-star .la-user-round-star__spread { transform-box: view-box; transform-origin: 17px 17.3px; transform: scale(0); }
.la-user-round-star .la-user-round-star__fx-solid, .la-user-round-star .la-user-round-star__fx-gold, .la-user-round-star .la-user-round-star__fx-ray { opacity: 0; }
.la-user-round-star .la-user-round-star__fx-ray { transform-box: view-box; transform-origin: 10px 8px; }
.la-user-round-star:hover .la-user-round-star__star, .la-user-round-star.la-on .la-user-round-star__star { animation: la-user-round-star-toss 1.2s both; }
.la-user-round-star:hover .la-user-round-star__spread, .la-user-round-star.la-on .la-user-round-star__spread { animation: la-user-round-star-spread 1.2s both; }
.la-user-round-star:hover .la-user-round-star__fx-solid, .la-user-round-star.la-on .la-user-round-star__fx-solid { animation: la-user-round-star-on 1.2s both; }
.la-user-round-star:hover .la-user-round-star__fx-gold, .la-user-round-star.la-on .la-user-round-star__fx-gold { animation: la-user-round-star-gold 1.2s both; }
.la-user-round-star:hover .la-user-round-star__fx-ray, .la-user-round-star.la-on .la-user-round-star__fx-ray { animation: la-user-round-star-burst 1.2s both; }
.la-user-round-star:hover .la-user-round-star__fx-hollow, .la-user-round-star.la-on .la-user-round-star__fx-hollow { animation: la-user-round-star-hollow 1.2s both; }
@keyframes la-user-round-star-hollow {
  0%, 84% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-user-round-star-toss {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translate(.4px, -3.4px) rotate(170deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: translateY(.6px) rotate(360deg) scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  46.1%, 100% { transform: none; }
}
@keyframes la-user-round-star-spread {
  0%, 33% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  52%, 70% { transform: scale(1); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: scale(0); }
}
@keyframes la-user-round-star-on {
  0%, 33% { opacity: 0; animation-timing-function: steps(1, end); }
  33.1%, 93% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-user-round-star-gold {
  0%, 33% { opacity: 0; animation-timing-function: steps(1, end); }
  33.1%, 98% { opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; }
}
@keyframes la-user-round-star-burst {
  0%, 44% { opacity: 0; transform: scale(.86); animation-timing-function: steps(1, end); }
  44.1% { opacity: 1; transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 68% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  76%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-star .la-user-round-star__star, .la-user-round-star .la-user-round-star__spread, .la-user-round-star .la-user-round-star__fx-solid, .la-user-round-star .la-user-round-star__fx-gold, .la-user-round-star .la-user-round-star__fx-ray, .la-user-round-star .la-user-round-star__fx-hollow { animation: none !important; } }
`

export function UserRoundStarIcon({ size = 24, animate, className, ...props }: UserRoundStarIconProps) {
  const id = `la-user-round-star-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-user-round-star${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-fill`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-user-round-star__spread" cx="17" cy="17.3" r="20" fill="#fff" stroke="none" />
          <path className="la-user-round-star__star" d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" fill="#000" stroke="#000" strokeWidth={4.4} />
        </mask>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-user-round-star__fx-hollow" d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M2 21a8 8 0 0 1 6.778-7.905" />
      <path d="M8.927 12.885a5 5 0 1 1 6.061-4.535" />
      <g mask={`url(#${id}-fill)`} fill="currentColor">
        <path className="la-user-round-star__fx-solid" d="M2 21a8 8 0 0 1 16 0z" />
        <circle className="la-user-round-star__fx-solid" cx="10" cy="8" r="5" />
      </g>
      <path className="la-user-round-star__fx-ray" d="M1.88 6.86L1.19 6.76" />
      <path className="la-user-round-star__fx-ray" d="M4.62 1.81L4.16 1.28" />
      <path className="la-user-round-star__fx-ray" d="M15.38 1.81L15.84 1.28" />
      <path className="la-user-round-star__fx-ray" d="M18.12 6.86L18.81 6.76" />
      <g className="la-user-round-star__star">
        <path className="la-user-round-star__fx-gold" mask={`url(#${id}-hollow)`} stroke="none" fill="currentColor" d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
        <path d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
      </g>
    </svg>
  )
}

export default UserRoundStarIcon
