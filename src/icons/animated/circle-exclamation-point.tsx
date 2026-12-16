import type { SVGProps } from 'react'

export interface CircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Alert: the exclamation mark crouches, leaps up stretched to get your attention, hangs, and slams back down with a
// squash that knocks its dot down a hop; the dot comes back up as the mark recovers. The ring holds still.
// The stem scales about its bottom end, so it crouches toward the dot; at the top of the leap its cap stays
// about 1.8u clear of the ring.
const css = `
.la-circle-exclamation-point .la-circle-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__stem, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__stem { animation: la-circle-exclamation-point-leap .9s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__dot, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__dot { animation: la-circle-exclamation-point-knock .9s both; }
@keyframes la-circle-exclamation-point-leap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 38% { transform: translateY(-1.2px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: translateY(.6px) scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-circle-exclamation-point-knock {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-exclamation-point .la-circle-exclamation-point__stem, .la-circle-exclamation-point .la-circle-exclamation-point__dot { animation: none !important; } }
`

export function CircleExclamationPointIcon({ size = 24, animate, className, ...props }: CircleExclamationPointIconProps) {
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
      className={`la-circle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <line className="la-circle-exclamation-point__stem" x1="12" x2="12" y1="8" y2="12" />
      <line className="la-circle-exclamation-point__dot" x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  )
}

export default CircleExclamationPointIcon
