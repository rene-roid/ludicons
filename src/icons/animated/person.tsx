import type { SVGProps } from 'react'

export interface PersonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Standing up for a full measure: arms and feet open out until the figure is spread wide, hold it, and fold back in.
// Arms and legs are one path each, so every limb swings as a copy of its own.
const css = `
.la-person .la-person__fx-limbs { opacity: 0; }
.la-person .la-person__arm-l, .la-person .la-person__arm-r { transform-box: view-box; transform-origin: 12px 8px; }
.la-person .la-person__leg-l, .la-person .la-person__leg-r { transform-box: view-box; transform-origin: 12px 14px; }
.la-person:hover .la-person__joined, .la-person.la-on .la-person__joined { animation: la-person-joined 0.95s both; }
.la-person:hover .la-person__fx-limbs, .la-person.la-on .la-person__fx-limbs { animation: la-person-fx-limbs 0.95s both; }
.la-person:hover .la-person__body, .la-person.la-on .la-person__body { animation: la-person-body 0.95s both; }
.la-person:hover .la-person__arm-l, .la-person.la-on .la-person__arm-l { animation: la-person-arm-l 0.95s both; }
.la-person:hover .la-person__arm-r, .la-person.la-on .la-person__arm-r { animation: la-person-arm-r 0.95s both; }
.la-person:hover .la-person__leg-l, .la-person.la-on .la-person__leg-l { animation: la-person-leg-l 0.95s both; }
.la-person:hover .la-person__leg-r, .la-person.la-on .la-person__leg-r { animation: la-person-leg-r 0.95s both; }
@keyframes la-person-joined {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 1; }
}
@keyframes la-person-fx-limbs {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 0; }
}
@keyframes la-person-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.58%, 50.53% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-person-arm-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.58%, 50.53% { transform: rotate(56deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-person-arm-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.58%, 50.53% { transform: rotate(-56deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-person-leg-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.58%, 50.53% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-person-leg-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.58%, 50.53% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person .la-person__joined, .la-person .la-person__fx-limbs, .la-person .la-person__body, .la-person .la-person__arm-l, .la-person .la-person__arm-r, .la-person .la-person__leg-l, .la-person .la-person__leg-r { animation: none !important; } }
`

export function PersonIcon({ size = 24, animate, className, ...props }: PersonIconProps) {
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
      className={`la-person${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person__body">
        <circle cx="12" cy="4" r="1" fill="currentColor" />
        <path d="M12 8v6" />
        <g className="la-person__joined">
          <path d="m15 21-.578-1.734A26.6 26.6 0 0 0 12 14a26.6 26.6 0 0 0-2.422 5.266L9 21" />
          <path d="M7 13s2.415-5 5-5 5 5 5 5" />
        </g>
        <g className="la-person__fx-limbs">
          <path className="la-person__fx-limbs-s la-person__arm-l" d="M7 13s2.415-5 5-5" />
          <path className="la-person__fx-limbs-s la-person__arm-r" d="M12 8c2.585 0 5 5 5 5" />
          <path className="la-person__fx-limbs-s la-person__leg-l" d="M12 14a26.6 26.6 0 0 0-2.422 5.266L9 21" />
          <path className="la-person__fx-limbs-s la-person__leg-r" d="m15 21-.578-1.734A26.6 26.6 0 0 0 12 14" />
        </g>
      </g>
    </svg>
  )
}

export default PersonIcon
