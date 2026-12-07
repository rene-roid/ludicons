import type { SVGProps } from 'react'

export interface BriefcaseBusinessIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carried off, like briefcase: grabbed by the handle and lifted, swung forward and back from the hand, then set
// down hard; the jolt of the landing knocks the clasp down a notch and it clicks back up into place.
const css = `
.la-briefcase-business__carry { transform-box: view-box; transform-origin: 12px 2px; }
.la-briefcase-business__latch { transform-box: fill-box; transform-origin: center; }
.la-briefcase-business:hover .la-briefcase-business__carry, .la-briefcase-business.la-on .la-briefcase-business__carry { animation: la-briefcase-business-carry 1.15s both; }
.la-briefcase-business:hover .la-briefcase-business__latch, .la-briefcase-business.la-on .la-briefcase-business__latch { animation: la-briefcase-business-latch 1.15s both; }
@keyframes la-briefcase-business-carry {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  12.17% { transform: translateY(-.75px) rotate(-3deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  26.96% { transform: translateY(-.75px) rotate(8deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  41.74% { transform: translateY(-.75px) rotate(-6.5deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  54.78% { transform: translateY(-.75px) rotate(4deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  66.09% { transform: translateY(-.75px) scale(.9); stroke-width: 2.22px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.09%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-briefcase-business-latch {
  0%, 76.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-business .la-briefcase-business__carry, .la-briefcase-business .la-briefcase-business__latch { animation: none !important; } }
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
      <g className="la-briefcase-business__carry">
        <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M22 13a18.15 18.15 0 0 1-20 0" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
        <path className="la-briefcase-business__latch" d="M12 12h.01" />
      </g>
    </svg>
  )
}

export default BriefcaseBusinessIcon
