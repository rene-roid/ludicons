import { useId, type SVGProps } from 'react'

export interface HouseHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A home full of love: the heart fills up from the bottom, beats twice, lub-dub, and on the second beat two little
// hearts burst out through the roof and float off into the corners.
const css = `
.la-house-heart .la-house-heart__heart { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-heart .la-house-heart__fx-love { opacity: 0; }
.la-house-heart .la-house-heart__fx-heart-l, .la-house-heart .la-house-heart__fx-heart-r { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-house-heart:hover .la-house-heart__heart, .la-house-heart.la-on .la-house-heart__heart { animation: la-house-heart-beat 1.2s both; }
.la-house-heart:hover .la-house-heart__fx-love, .la-house-heart.la-on .la-house-heart__fx-love { animation: la-house-heart-full 1.2s both; }
.la-house-heart:hover .la-house-heart__level, .la-house-heart.la-on .la-house-heart__level { animation: la-house-heart-fill 1.2s both; }
.la-house-heart:hover .la-house-heart__fx-heart-l, .la-house-heart.la-on .la-house-heart__fx-heart-l { animation: la-house-heart-float-l 1.2s both; }
.la-house-heart:hover .la-house-heart__fx-heart-r, .la-house-heart.la-on .la-house-heart__fx-heart-r { animation: la-house-heart-float-r 1.2s both; }
@keyframes la-house-heart-beat {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: scale(1.2); animation-timing-function: ease-in-out; }
  44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 56% { transform: scale(1.32); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-house-heart-full {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-house-heart-fill {
  0%, 3% { transform: translateY(11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-house-heart-float-l {
  0%, 45.9% { opacity: 0; transform: translate(4px, 4.5px) scale(.3); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translate(4px, 4.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; transform: none; animation-timing-function: linear; }
  76% { opacity: 1; transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  86%, 100% { opacity: 0; transform: translateY(-1px) scale(.4); }
}
@keyframes la-house-heart-float-r {
  0%, 45.9% { opacity: 0; transform: translate(-4px, 4.5px) scale(.3); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translate(-4px, 4.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; transform: none; animation-timing-function: linear; }
  76% { opacity: 1; transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  86%, 100% { opacity: 0; transform: translateY(-1px) scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-house-heart .la-house-heart__heart, .la-house-heart .la-house-heart__fx-love, .la-house-heart .la-house-heart__level, .la-house-heart .la-house-heart__fx-heart-l, .la-house-heart .la-house-heart__fx-heart-r { animation: none !important; } }
`

export function HouseHeartIcon({ size = 24, animate, className, ...props }: HouseHeartIconProps) {
  const id = `la-house-heart-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-house-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-level`}>
          <rect className="la-house-heart__level" x="4" y="7" width="16" height="11" />
        </clipPath>
      </defs>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <g className="la-house-heart__heart">
        <path d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-house-heart__fx-love" fill="currentColor" d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </g>
      </g>
      <path className="la-house-heart__fx-heart-l" fill="currentColor" stroke="none" d="M3.4 6.1 1.35 4A1.45 1.45 0 0 1 3.4 1.95 1.45 1.45 0 0 1 5.45 4z" />
      <path className="la-house-heart__fx-heart-r" fill="currentColor" stroke="none" d="M20.6 6.1 18.55 4A1.45 1.45 0 0 1 20.6 1.95 1.45 1.45 0 0 1 22.65 4z" />
    </svg>
  )
}

export default HouseHeartIcon
