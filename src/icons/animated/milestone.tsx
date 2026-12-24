import { type SVGProps, useId } from 'react'

export interface MilestoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reached: ink runs along the signpost to its tip, a tick is written on it in white and held, and the ink runs on
// out of the tip.
const css = `
.la-milestone .la-milestone__fx-ink, .la-milestone .la-milestone__fx-tick { opacity: 0; }
.la-milestone:hover .la-milestone__fx-ink, .la-milestone.la-on .la-milestone__fx-ink { animation: la-milestone-ink 1.05s both; }
.la-milestone:hover .la-milestone__fx-tick, .la-milestone.la-on .la-milestone__fx-tick { animation: la-milestone-tick 1.05s both; }
@keyframes la-milestone-ink {
  0% { opacity: 1; transform: translate(-20px, 0px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  30.48% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  97.14%, 100% { opacity: 1; transform: translate(20px, 0px); }
}
@keyframes la-milestone-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  49.52%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-milestone .la-milestone__fx-ink, .la-milestone .la-milestone__fx-tick { animation: none !important; } }
`

export function MilestoneIcon({ size = 24, animate, className, ...props }: MilestoneIconProps) {
  const id = `la-milestone-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-milestone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sign`}>
          <path d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
        </clipPath>
        <mask id={`${id}-tick`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-milestone__fx-tick" pathLength={1} stroke="#000" d="m14.5 8-3.2 3.2-1.9-1.9" />
        </mask>
      </defs>
      <path d="M12 13v8" />
      <path d="M12 3v3" />
      <path d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
      <g clipPath={`url(#${id}-sign)`}>
        <g mask={`url(#${id}-tick)`}>
          <rect className="la-milestone__fx-ink" x="2.5" y="5" width="20" height="9" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MilestoneIcon
