import type { SVGProps } from 'react'

export interface BanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Deadbolt: the bar is slid back out through the ring, straining, then shot home across it; it slams into
// the far side so hard that it pokes through and the ring buckles along the bolt, then the bolt settles back
// and the ring wobbles round.
const css = `
.la-ban .la-ban__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-ban:hover .la-ban__ring, .la-ban.la-on .la-ban__ring { animation: la-ban-buckle 1s both; }
.la-ban:hover .la-ban__bolt, .la-ban.la-on .la-ban__bolt { animation: la-ban-slide 1s both; }
@keyframes la-ban-slide {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translate(-2.5px, -2.5px); animation-timing-function: ease-in-out; }
  27% { transform: translate(-2.2px, -2.5px); animation-timing-function: ease-in-out; }
  30% { transform: translate(-2.6px, -2.3px); animation-timing-function: ease-in-out; }
  33% { transform: translate(-2.6px, -2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { transform: translate(.8px, .8px); animation-timing-function: ease-out; }
  47% { transform: translate(-.35px, -.35px); animation-timing-function: ease-in-out; }
  55% { transform: translate(.12px, .12px); animation-timing-function: ease-in-out; }
  62%, 100% { transform: none; }
}
@keyframes la-ban-buckle {
  0%, 37% { transform: none; animation-timing-function: ease-out; }
  41% { transform: rotate(45deg) scale(1.08, .9) rotate(-45deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(45deg) scale(.95, 1.05) rotate(-45deg); animation-timing-function: ease-in-out; }
  59% { transform: rotate(45deg) scale(1.03, .98) rotate(-45deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(45deg) scale(.99, 1.01) rotate(-45deg); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ban .la-ban__ring, .la-ban .la-ban__bolt { animation: none !important; } }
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
      <path className="la-ban__bolt" d="M4.929 4.929 19.07 19.071" />
    </svg>
  )
}

export default BanIcon
