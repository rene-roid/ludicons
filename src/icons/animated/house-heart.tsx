import type { SVGProps } from 'react'

export interface HouseHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home is where the heart is: the heart beats twice, lub-dub, and each thump rocks the whole house, first up onto one
// corner and then onto the other.
const css = `
.la-house-heart .la-house-heart__house { transform-box: view-box; transform-origin: 20px 22px; }
.la-house-heart .la-house-heart__rock { transform-box: view-box; transform-origin: 4px 22px; }
.la-house-heart .la-house-heart__heart { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-heart:hover .la-house-heart__house, .la-house-heart.la-on .la-house-heart__house { animation: la-house-heart-lub 1.1s both; }
.la-house-heart:hover .la-house-heart__rock, .la-house-heart.la-on .la-house-heart__rock { animation: la-house-heart-dub 1.1s both; }
.la-house-heart:hover .la-house-heart__heart, .la-house-heart.la-on .la-house-heart__heart { animation: la-house-heart-beat 1.1s both; }
@keyframes la-house-heart-lub {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 100% { transform: none; }
}
@keyframes la-house-heart-dub {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53% { transform: rotate(-4.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: none; }
}
@keyframes la-house-heart-beat {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: scale(1.32); animation-timing-function: ease-in-out; }
  41% { transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: scale(1.4); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-heart .la-house-heart__house, .la-house-heart .la-house-heart__rock, .la-house-heart .la-house-heart__heart { animation: none !important; } }
`

export function HouseHeartIcon({ size = 24, animate, className, ...props }: HouseHeartIconProps) {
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
      <g className="la-house-heart__house">
        <g className="la-house-heart__rock">
          <path className="la-house-heart__heart" d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default HouseHeartIcon
