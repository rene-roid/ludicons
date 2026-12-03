import type { SVGProps } from 'react'

export interface BanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// "Not allowed": the bar is hauled up to stand upright in the ring, held there trembling, then slammed
// down across it; it bounces on its pivot and the ring shudders along the bar.
const css = `
.la-ban .la-ban__ring, .la-ban .la-ban__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-ban:hover .la-ban__ring, .la-ban.la-on .la-ban__ring { animation: la-ban-shudder 1s both; }
.la-ban:hover .la-ban__bar, .la-ban.la-on .la-ban__bar { animation: la-ban-slam 1s both; }
@keyframes la-ban-slam {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: rotate(48deg); animation-timing-function: ease-in-out; }
  28% { transform: rotate(45deg); animation-timing-function: ease-in-out; }
  32% { transform: rotate(49deg); animation-timing-function: ease-in-out; }
  35% { transform: rotate(47deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42% { transform: rotate(-10deg); animation-timing-function: ease-out; }
  50% { transform: rotate(6deg); animation-timing-function: ease-in-out; }
  58% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  66% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@keyframes la-ban-shudder {
  0%, 41% { transform: none; animation-timing-function: ease-out; }
  45% { transform: rotate(45deg) scale(1.08, .91) rotate(-45deg); animation-timing-function: ease-in-out; }
  53% { transform: rotate(45deg) scale(.95, 1.05) rotate(-45deg); animation-timing-function: ease-in-out; }
  61% { transform: rotate(45deg) scale(1.03, .98) rotate(-45deg); animation-timing-function: ease-in-out; }
  69% { transform: rotate(45deg) scale(.99, 1.01) rotate(-45deg); animation-timing-function: ease-in-out; }
  77%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ban .la-ban__ring, .la-ban .la-ban__bar { animation: none !important; } }
`

export function BanIcon({ size = 24, animate, className, ...props }: BanIconProps) {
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
      className={`la-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-ban__ring" cx="12" cy="12" r="10" />
      <path className="la-ban__bar" d="M4.929 4.929 19.07 19.071" />
    </svg>
  )
}

export default BanIcon
