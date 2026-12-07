import type { SVGProps } from 'react'

export interface BriefcaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carried off: the case is grabbed by its handle and lifted (raised, its body drawn up a little toward the grip,
// line weight held, so the swing fits the frame), swings forward and back from the hand like someone walking off
// with it, then is set back down hard and stops dead.
const css = `
.la-briefcase__carry { transform-box: view-box; transform-origin: 12px 2px; }
.la-briefcase:hover .la-briefcase__carry, .la-briefcase.la-on .la-briefcase__carry { animation: la-briefcase-carry .92s both; }
@keyframes la-briefcase-carry {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  15.21% { transform: translateY(-.75px) rotate(-3deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  33.7% { transform: translateY(-.75px) rotate(8deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  52.18% { transform: translateY(-.75px) rotate(-6.5deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  68.48% { transform: translateY(-.75px) rotate(4deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  82.61% { transform: translateY(-.75px) scale(.9); stroke-width: 2.22px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.11%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase .la-briefcase__carry { animation: none !important; } }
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
      <g className="la-briefcase__carry">
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseIcon
