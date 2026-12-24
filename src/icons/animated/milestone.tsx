import { type SVGProps, useId } from 'react'

export interface MilestoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Milestone reached: progress fills the sign from its tail to its tip, a tick is stamped out of it, the post jumps
// for joy with little fireworks, and then the sign empties out through its point.
const css = `
.la-milestone .la-milestone__fx-full { opacity: 0; }
.la-milestone .la-milestone__fx-tick { opacity: 0; }
.la-milestone .la-milestone__fx-ray { opacity: 0; }
.la-milestone:hover .la-milestone__fx-full, .la-milestone.la-on .la-milestone__fx-full { animation: la-milestone-full-show 1.2s both; }
.la-milestone:hover .la-milestone__sweep, .la-milestone.la-on .la-milestone__sweep { animation: la-milestone-progress 1.2s both; }
.la-milestone:hover .la-milestone__fx-tick, .la-milestone.la-on .la-milestone__fx-tick { animation: la-milestone-tick 1.2s both; }
.la-milestone:hover .la-milestone__sign, .la-milestone.la-on .la-milestone__sign { animation: la-milestone-jump 1.2s both; }
.la-milestone:hover .la-milestone__fx-ray, .la-milestone.la-on .la-milestone__fx-ray { animation: la-milestone-ray 1.2s both; }
@keyframes la-milestone-full-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.42% { opacity: 1; animation-timing-function: steps(1, end); }
  88.75%, 100% { opacity: 0; }
}
@keyframes la-milestone-progress {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  33.33% { transform: translateX(20px); animation-timing-function: linear; }
  72.5% { transform: translateX(20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { transform: translateX(40px); animation-timing-function: steps(1, end); }
  89.17%, 100% { transform: none; }
}
@keyframes la-milestone-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .85; animation-timing-function: steps(1, end); }
  35% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  89.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  89.58%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-milestone-jump {
  0% { transform: none; animation-timing-function: linear; }
  33.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-1px); animation-timing-function: linear; }
  60% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.67%, 100% { transform: none; }
}
@keyframes la-milestone-ray {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; animation-timing-function: steps(1, end); }
  41.67% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  55% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.85; animation-timing-function: steps(1, end); }
  65.92%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-milestone .la-milestone__fx-full, .la-milestone .la-milestone__sweep, .la-milestone .la-milestone__fx-tick, .la-milestone .la-milestone__sign, .la-milestone .la-milestone__fx-ray { animation: none !important; } }
`

export function MilestoneIcon({ size = 24, animate, className, ...props }: MilestoneIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`la-milestone-ink-${uid}`}>
          <rect className="la-milestone__sweep" x="-17" y="0" width="20" height="24" />
        </clipPath>
        <mask id={`la-milestone-tick-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path className="la-milestone__fx-tick" pathLength={1} stroke="#000" strokeWidth={1.9} d="m8.7 9.6 2 1.7 3.8-3.6" />
        </mask>
      </defs>
      <g className="la-milestone__sign">
        <path d="M12 13v8" />
        <path d="M12 3v3" />
        <path d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
        <g mask={`url(#la-milestone-tick-${uid})`}>
          <g clipPath={`url(#la-milestone-ink-${uid})`}>
            <path className="la-milestone__fx-full" fill="currentColor" stroke="none" d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
          </g>
        </g>
      </g>
      <path className="la-milestone__fx-ray" pathLength={1} d="M7.6 3.2 6.4 1.6" />
      <path className="la-milestone__fx-ray" pathLength={1} d="M16.4 3.2l1.2-1.6" />
      <path className="la-milestone__fx-ray" pathLength={1} d="M7.6 16.4 5 19.6" />
      <path className="la-milestone__fx-ray" pathLength={1} d="M16.4 16.4l2.6 3.2" />
    </svg>
  )
}

export default MilestoneIcon
