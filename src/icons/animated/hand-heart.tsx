import { type SVGProps } from 'react'

export interface HandHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Given with care: the open hand dips and lifts the heart up, love fills it from the middle as it rises, it beats
// once, and the ink draws back in as the hand settles.
const css = `
.la-hand-heart .la-hand-heart__heart { transform-box: view-box; transform-origin: 16px 8.2px; }
.la-hand-heart .la-hand-heart__fx-ink { transform-box: view-box; transform-origin: 16px 7.6px; transform: scale(0); }
.la-hand-heart:hover .la-hand-heart__all, .la-hand-heart.la-on .la-hand-heart__all { animation: la-hand-heart-all 1.05s both; }
.la-hand-heart:hover .la-hand-heart__heart, .la-hand-heart.la-on .la-hand-heart__heart { animation: la-hand-heart-heart 1.05s both; }
.la-hand-heart:hover .la-hand-heart__fx-ink, .la-hand-heart.la-on .la-hand-heart__fx-ink { animation: la-hand-heart-ink 1.05s both; }
@keyframes la-hand-heart-all {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 60.95% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-hand-heart-heart {
  0%, 40.95% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  52.38% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.38%, 100% { transform: none; }
}
@keyframes la-hand-heart-ink {
  0%, 18.1% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.81%, 68.57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-hand-heart .la-hand-heart__all, .la-hand-heart .la-hand-heart__heart, .la-hand-heart .la-hand-heart__fx-ink { animation: none !important; } }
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
      <g className="la-hand-heart__all">
        <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
        <path d="m2 15 6 6" />
        <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
        <g className="la-hand-heart__heart">
          <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
          <path className="la-hand-heart__fx-ink" fill="currentColor" stroke="none" d="m16 11.95 3.5-3.254C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946z" />
        </g>
      </g>
    </svg>
  )
}

export default HandHeartIcon
