import type { SVGProps } from 'react'

export interface ForkliftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lifting a load: a crate lands on the forks and the truck noses down under the weight; the forks carry the crate all
// the way up the mast, hold it there, and set it down again.
const css = `
.la-forklift__truck { transform-box: view-box; transform-origin: 13px 19px; }
.la-forklift__fx-crate { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-forklift:hover .la-forklift__truck, .la-forklift.la-on .la-forklift__truck { animation: la-forklift-strain 1.2s both; }
.la-forklift:hover .la-forklift__lift, .la-forklift.la-on .la-forklift__lift { animation: la-forklift-lift 1.2s both; }
.la-forklift:hover .la-forklift__fx-crate, .la-forklift.la-on .la-forklift__fx-crate { animation: la-forklift-crate 1.2s both; }
@keyframes la-forklift-crate {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  1% { opacity: 1; }
  8%, 90% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  97% { opacity: 1; transform: scale(.3); }
  98%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-forklift-strain {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  16%, 22% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  45%, 100% { transform: none; }
}
@keyframes la-forklift-lift {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  48%, 60% { transform: translateY(-11px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-forklift .la-forklift__truck, .la-forklift .la-forklift__lift, .la-forklift .la-forklift__fx-crate { animation: none !important; } }
`

export function ForkliftIcon({ size = 24, animate, className, ...props }: ForkliftIconProps) {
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
      className={`la-forklift${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-forklift__truck">
        <path d="M12 12H5a2 2 0 0 0-2 2v5" />
        <path d="M16 19V2" />
        <path d="M6 12V7a2 2 0 0 1 2-2h2.172a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 16 10.828" />
        <path d="M7 19h4" />
        <g className="la-forklift__lift">
          <path d="M15 19h7" />
          <rect className="la-forklift__fx-crate" x="18" y="13" width="5" height="5" rx=".8" fill="currentColor" stroke="none" />
        </g>
        <circle cx="13" cy="19" r="2" />
        <circle cx="5" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default ForkliftIcon
