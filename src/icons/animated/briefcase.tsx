import type { SVGProps } from 'react'

export interface BriefcaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carried off: the case is grabbed by its handle and lifted (it shrinks toward the grip, line weight held, so the
// swing fits the frame), swings forward and back from the hand like someone walking off with it, then is set
// back down and lands with a thud.
const css = `
.la-briefcase__land { transform-box: view-box; transform-origin: 12px 21px; }
.la-briefcase__carry { transform-box: view-box; transform-origin: 12px 2px; }
.la-briefcase:hover .la-briefcase__carry, .la-briefcase.la-on .la-briefcase__carry { animation: la-briefcase-carry 1.15s both; }
.la-briefcase:hover .la-briefcase__land, .la-briefcase.la-on .la-briefcase__land { animation: la-briefcase-land 1.15s both; }
@keyframes la-briefcase-carry {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  12.17% { transform: rotate(-3deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  26.96% { transform: rotate(9.5deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  41.74% { transform: rotate(-7deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  54.78% { transform: rotate(4deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  66.09% { transform: scale(.86); stroke-width: 2.33px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.09%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-briefcase-land {
  0%, 76.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: scale(1.03, .93); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase .la-briefcase__carry, .la-briefcase .la-briefcase__land { animation: none !important; } }
`

export function BriefcaseIcon({ size = 24, animate, className, ...props }: BriefcaseIconProps) {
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
      className={`la-briefcase${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase__land">
        <g className="la-briefcase__carry">
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcaseIcon
