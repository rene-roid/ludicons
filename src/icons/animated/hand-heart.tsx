import type { SVGProps } from 'react'

export interface HandHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Given with love: the hand draws the heart in close, holds it out, and the heart beats twice in the palm,
// lub-dub, the hand giving a little under each beat.
const css = `
.la-hand-heart .la-hand-heart__heart { transform-box: view-box; transform-origin: 15.5px 11.5px; }
.la-hand-heart:hover .la-hand-heart__hand, .la-hand-heart.la-on .la-hand-heart__hand { animation: la-hand-heart-offer 1.1s both; }
.la-hand-heart:hover .la-hand-heart__heart, .la-hand-heart.la-on .la-hand-heart__heart { animation: la-hand-heart-beat 1.1s both; }
@keyframes la-hand-heart-offer {
  0% { transform: none; animation-timing-function: ease-in-out; }
  19%, 21% { transform: translate(-.8px, 1.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 34% { transform: translateY(-.6px); animation-timing-function: ease-in-out; }
  45%, 47% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 61% { transform: translateY(-.4px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-hand-heart-beat {
  0%, 4% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  19%, 21% { transform: scale(.74); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 34% { transform: scale(1.14); stroke-width: 1.9px; animation-timing-function: ease-in-out; }
  45%, 47% { transform: scale(.8); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 61% { transform: scale(1.14); stroke-width: 1.9px; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-heart .la-hand-heart__hand, .la-hand-heart .la-hand-heart__heart { animation: none !important; } }
`

export function HandHeartIcon({ size = 24, animate, className, ...props }: HandHeartIconProps) {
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
      className={`la-hand-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-heart__hand">
        <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
        <path className="la-hand-heart__heart" d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
        <path d="m2 15 6 6" />
        <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
      </g>
    </svg>
  )
}

export default HandHeartIcon
