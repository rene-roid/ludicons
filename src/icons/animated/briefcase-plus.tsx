import type { SVGProps } from 'react'

export interface BriefcasePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added: the plus shrinks away as the case is grabbed, the case is carried like briefcase (lifted, swung from the
// hand, set down hard), and once it has landed the plus pops back into its corner from nothing, a little past
// full size (line weight held), and settles.
const css = `
.la-briefcase-plus__carry { transform-box: view-box; transform-origin: 12px 2px; }
.la-briefcase-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-briefcase-plus:hover .la-briefcase-plus__carry, .la-briefcase-plus.la-on .la-briefcase-plus__carry { animation: la-briefcase-plus-carry 1.4s both; }
.la-briefcase-plus:hover .la-briefcase-plus__plus, .la-briefcase-plus.la-on .la-briefcase-plus__plus { animation: la-briefcase-plus-pop 1.4s both; }
@keyframes la-briefcase-plus-carry {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  10% { transform: translateY(-.75px) rotate(-3deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  22.14% { transform: translateY(-.75px) rotate(8deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  34.29% { transform: translateY(-.75px) rotate(-6.5deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  45% { transform: translateY(-.75px) rotate(4deg) scale(.9); stroke-width: 2.22px; animation-timing-function: ease-in-out; }
  54.29% { transform: translateY(-.75px) scale(.9); stroke-width: 2.22px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-briefcase-plus-pop {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8%, 63% { transform: scale(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71% { transform: scale(1.15); stroke-width: 1.74px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-plus .la-briefcase-plus__carry, .la-briefcase-plus .la-briefcase-plus__plus { animation: none !important; } }
`

export function BriefcasePlusIcon({ size = 24, animate, className, ...props }: BriefcasePlusIconProps) {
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
      className={`la-briefcase-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase-plus__carry">
        <path d="M13.354 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.354" />
        <path d="M16 11.354V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <g className="la-briefcase-plus__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcasePlusIcon
