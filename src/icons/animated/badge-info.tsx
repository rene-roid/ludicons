import type { SVGProps } from 'react'

export interface BadgeInfoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A seal stamped into wax: the badge is lifted toward you with a little twist, slammed down flat,
// impact lines burst from the corners, and it jiggles like soft wax before it sets.
// Here's the info: the "i" crouches while the badge is lifted and holds through the slam, then pops its dot
// up high with a stretch, catches it on the stem with a squash, and gives a smaller second hop.
const css = `
.la-badge-info .la-badge-info__seal { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-info .la-badge-info__fx-tick { opacity: 0; }
.la-badge-info:hover .la-badge-info__seal, .la-badge-info.la-on .la-badge-info__seal { animation: la-badge-info-seal 1.1s both; }
.la-badge-info:hover .la-badge-info__fx-tick, .la-badge-info.la-on .la-badge-info__fx-tick { animation: la-badge-info-tick 1.1s ease-out both; }
@keyframes la-badge-info-seal {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.18% { transform: scale(1.07) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.45% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.36% { transform: scale(1.09, .91); animation-timing-function: ease-in-out; }
  37.73% { transform: scale(.95, 1.05); animation-timing-function: ease-in-out; }
  44.09% { transform: scale(1.03, .97); animation-timing-function: ease-in-out; }
  50.45% { transform: scale(.99, 1.01); animation-timing-function: ease-in-out; }
  56.82%, 100% { transform: none; }
}
@keyframes la-badge-info-tick {
  0%, 24.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  26.36% { opacity: 1; }
  34.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  47.27%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
.la-badge-info .la-badge-info__stem { transform-box: view-box; transform-origin: 12px 16px; }
.la-badge-info .la-badge-info__dot { transform-box: view-box; transform-origin: 12px 8px; }
.la-badge-info:hover .la-badge-info__stem, .la-badge-info.la-on .la-badge-info__stem { animation: la-badge-info-stem 1.1s both; }
.la-badge-info:hover .la-badge-info__dot, .la-badge-info.la-on .la-badge-info__dot { animation: la-badge-info-hop 1.1s both; }
@keyframes la-badge-info-stem {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 36.36% { transform: scaleY(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.91% { transform: scaleY(1.14); animation-timing-function: ease-in-out; }
  46.36%, 56.36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.55% { transform: scaleY(.76); animation-timing-function: ease-in-out; }
  64.09% { transform: scaleY(1.05); animation-timing-function: ease-in-out; }
  68.18%, 73.18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.45% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  80% { transform: scaleY(1.02); animation-timing-function: ease-in-out; }
  85.45%, 100% { transform: none; }
}
@keyframes la-badge-info-hop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.18%, 36.36% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.91% { transform: translateY(-1.6px) scale(.8, 1.4); animation-timing-function: ease-out; }
  46.36% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  56.36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.55% { transform: translateY(.96px) scale(1.4, .7); animation-timing-function: ease-in-out; }
  64.09% { transform: translateY(-.2px); animation-timing-function: ease-out; }
  68.18% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  73.18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.45% { transform: translateY(.4px) scale(1.2, .85); animation-timing-function: ease-in-out; }
  80% { transform: translateY(-.08px); animation-timing-function: ease-in-out; }
  85.45%, 100% { transform: none; }
}}
@media (prefers-reduced-motion: reduce) { .la-badge-info .la-badge-info__seal, .la-badge-info .la-badge-info__fx-tick, .la-badge-info .la-badge-info__stem, .la-badge-info .la-badge-info__dot { animation: none !important; } }
`

export function BadgeInfoIcon({ size = 24, animate, className, ...props }: BadgeInfoIconProps) {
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
      className={`la-badge-info${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-info__seal">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
        <line className="la-badge-info__stem" x1="12" x2="12" y1="16" y2="12" />
        <line className="la-badge-info__dot" x1="12" x2="12.01" y1="8" y2="8" />
      </g>
      <path className="la-badge-info__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 3.1l1.4-1.4" />
      <path className="la-badge-info__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 3.1 1.7 1.7" />
      <path className="la-badge-info__fx-tick" pathLength={1} strokeWidth={1.5} d="M20.9 20.9l1.4 1.4" />
      <path className="la-badge-info__fx-tick" pathLength={1} strokeWidth={1.5} d="M3.1 20.9l-1.4 1.4" />
    </svg>
  )
}

export default BadgeInfoIcon
