import type { SVGProps } from 'react'

export interface BanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rubber stamp: the sign crouches, then is yanked up off the page toward you, huge and tilted like a stamp
// in a fist, hovers a beat, and slams back onto the page at its real size; impact ticks burst off the corners and it rocks
// on the hit before it settles. Looming over the page is the story, so overflow is visible.
const css = `
.la-ban { overflow: visible; }
.la-ban .la-ban__stamp, .la-ban .la-ban__fx-ticks { transform-box: view-box; transform-origin: 12px 12px; }
.la-ban .la-ban__fx-ticks { opacity: 0; }
.la-ban:hover .la-ban__stamp, .la-ban.la-on .la-ban__stamp { animation: la-ban-stamp 1.1s both; }
.la-ban:hover .la-ban__fx-ticks, .la-ban.la-on .la-ban__fx-ticks { animation: la-ban-impact 1.1s both; }
@keyframes la-ban-stamp {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(1.75) rotate(-20deg); animation-timing-function: ease-in-out; }
  30% { transform: scale(1.68) rotate(-17deg); animation-timing-function: ease-in-out; }
  36% { transform: scale(1.75) rotate(-21deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: scale(.9) rotate(2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: scale(1.05) rotate(-3deg); animation-timing-function: ease-in-out; }
  63% { transform: scale(.98) rotate(1.5deg); animation-timing-function: ease-in-out; }
  72% { transform: scale(1.01) rotate(-.5deg); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-ban-impact {
  0%, 44% { transform: scale(.86); opacity: 0; animation-timing-function: steps(1, end); }
  45% { transform: scale(.86); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: scale(1.06); opacity: 1; animation-timing-function: ease-in; }
  64% { transform: scale(1.1); opacity: 0; }
  100% { transform: scale(1.1); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ban .la-ban__stamp, .la-ban .la-ban__fx-ticks { animation: none !important; } }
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
      <g className="la-ban__stamp">
        <circle cx="12" cy="12" r="10" />
        <path d="M4.929 4.929 19.07 19.071" />
      </g>
      {/* impact ticks off the four corners: only exist for the hit */}
      <path className="la-ban__fx-ticks" strokeWidth={1.5} d="M20.4 3.6 22.2 1.8M3.6 3.6 1.8 1.8M20.4 20.4 22.2 22.2M3.6 20.4 1.8 22.2" />
    </svg>
  )
}

export default BanIcon
