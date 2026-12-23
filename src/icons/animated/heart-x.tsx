import type { SVGProps } from 'react'

export interface HeartXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the heart swells with its first beat, but the X, lifted off, slams down on it before the second: the heart is
// knocked back, flinches there, and recovers.
const css = `
.la-heart-x .la-heart-x__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-x .la-heart-x__x { transform-box: fill-box; transform-origin: center; }
.la-heart-x:hover .la-heart-x__heart, .la-heart-x.la-on .la-heart-x__heart { animation: la-heart-x-flinch 1.1s both; }
.la-heart-x:hover .la-heart-x__x, .la-heart-x.la-on .la-heart-x__x { animation: la-heart-x-slam 1.1s both; }
@keyframes la-heart-x-flinch {
  0%, 6% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  19%, 21% { transform: scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 38% { transform: scale(1.07); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 58% { transform: translate(-1.4px, -1px) rotate(-9deg) scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-x-slam {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 31% { transform: translate(1.3px, 4.2px) rotate(13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39%, 50% { transform: translate(-1px, -.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-x .la-heart-x__heart, .la-heart-x .la-heart-x__x { animation: none !important; } }
`

export function HeartXIcon({ size = 24, animate, className, ...props }: HeartXIconProps) {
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
      className={`la-heart-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-heart-x__x">
        <path d="m15.5 12.5 5 5" />
        <path d="m20.5 12.5-5 5" />
      </g>
      <path className="la-heart-x__heart" d="M21.955 8.774a5.5 5.5 0 0 0-9.546-2.95.6.6 0 0 1-.818 0A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 2.57.352" />
    </svg>
  )
}

export default HeartXIcon
