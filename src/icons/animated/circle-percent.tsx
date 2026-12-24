import { type SVGProps, useId } from 'react'

export interface CirclePercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting up to a hundred: the circle fills in solid like a pie chart, a quarter at a time, 25, 50, 75, 100 percent,
// with the sign showing white where the ink covers it; it stands there full, and then the ink runs out the way it came
// in.
const css = `
.la-circle-percent .la-circle-percent__fx-share, .la-circle-percent .la-circle-percent__fx-share-cut { opacity: 0; }
.la-circle-percent:hover .la-circle-percent__fx-share, .la-circle-percent.la-on .la-circle-percent__fx-share, .la-circle-percent:hover .la-circle-percent__fx-share-cut, .la-circle-percent.la-on .la-circle-percent__fx-share-cut { animation: la-circle-percent-show-share 1.25s both; }
@keyframes la-circle-percent-show-share {
  0%, 4% { opacity: 1; stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2%, 20.8% { opacity: 1; stroke-dasharray: 0.25 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.2%, 36.8% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.2%, 52.8% { opacity: 1; stroke-dasharray: 0.75 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2%, 76.8% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  96.08%, 100% { opacity: 0; stroke-dasharray: 0 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-percent .la-circle-percent__fx-share, .la-circle-percent .la-circle-percent__fx-share-cut { animation: none !important; } }
`

export function CirclePercentIcon({ size = 24, animate, className, ...props }: CirclePercentIconProps) {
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
      className={`la-circle-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-circle-percent-inside-${uid}`}><circle cx="12" cy="12" r="10" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-circle-percent-sign-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path stroke="#000" d="m15 9-6 6M9 9h.01M15 15h.01" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36" id={`la-circle-percent-dry-${uid}`}>
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <g stroke="#000"><circle className="la-circle-percent__fx-share-cut" cx="12" cy="12" r="7" pathLength={1} strokeWidth={14} strokeLinecap="butt" transform="rotate(-90 12 12)" /></g>
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#la-circle-percent-sign-${uid})`}><g clipPath={`url(#la-circle-percent-inside-${uid})`}><circle className="la-circle-percent__fx-share" cx="12" cy="12" r="7" pathLength={1} strokeWidth={14} strokeLinecap="butt" transform="rotate(-90 12 12)" /></g></g>
      <g mask={`url(#la-circle-percent-dry-${uid})`}>
        <path d="m15 9-6 6" />
        <path d="M9 9h.01" />
        <path d="M15 15h.01" />
      </g>
    </svg>
  )
}

export default CirclePercentIcon
