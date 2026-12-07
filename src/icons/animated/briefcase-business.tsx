import type { SVGProps } from 'react'

export interface BriefcaseBusinessIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carried off, like briefcase: grabbed by the handle and lifted, swung forward and back from the hand, then set
// down with a thud; the landing snaps the latch shut (the dot pops big and eases back).
const css = `
.la-briefcase-business__land { transform-box: view-box; transform-origin: 12px 21px; }
.la-briefcase-business__carry { transform-box: view-box; transform-origin: 12px 2px; }
.la-briefcase-business__latch { transform-box: fill-box; transform-origin: center; }
.la-briefcase-business:hover .la-briefcase-business__carry, .la-briefcase-business.la-on .la-briefcase-business__carry { animation: la-briefcase-business-carry 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__land, .la-briefcase-business.la-on .la-briefcase-business__land { animation: la-briefcase-business-land 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__latch, .la-briefcase-business.la-on .la-briefcase-business__latch { animation: la-briefcase-business-latch 1.15s both; }
@keyframes la-briefcase-business-carry {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  12.17% { transform: rotate(-3deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  26.96% { transform: rotate(9.5deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  41.74% { transform: rotate(-7deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  54.78% { transform: rotate(4deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  66.09% { transform: scale(.86); stroke-width: 2.33px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.09%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-briefcase-business-land {
  0%, 76.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: scale(1.03, .93); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@keyframes la-briefcase-business-latch {
  0%, 76.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.3% { transform: scale(2.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-business .la-briefcase-business__carry, .la-briefcase-business .la-briefcase-business__land, .la-briefcase-business .la-briefcase-business__latch { animation: none !important; } }
`

export function BriefcaseBusinessIcon({ size = 24, animate, className, ...props }: BriefcaseBusinessIconProps) {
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
      className={`la-briefcase-business${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase-business__land">
        <g className="la-briefcase-business__carry">
          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path d="M22 13a18.15 18.15 0 0 1-20 0" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
          <path className="la-briefcase-business__latch" d="M12 12h.01" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcaseBusinessIcon
