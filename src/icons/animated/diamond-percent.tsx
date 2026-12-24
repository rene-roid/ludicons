import { type SVGProps, useId } from 'react'

export interface DiamondPercentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counting up to a hundred: ink sweeps once round the diamond like a pie chart filling, with the sign showing white where the
// ink covers it; it stands there full for a beat, and then the ink runs out the way it came in (same as circle-percent).
const css = `
.la-diamond-percent .la-diamond-percent__fx-share { opacity: 0; }
.la-diamond-percent:hover .la-diamond-percent__fx-share, .la-diamond-percent.la-on .la-diamond-percent__fx-share { animation: la-diamond-percent-share 1.05s both; }
@keyframes la-diamond-percent-share {
  0%, 3% { opacity: 1; stroke-dasharray: 0 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 60% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 1.02 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  96.08%, 100% { opacity: 0; stroke-dasharray: 0 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-percent .la-diamond-percent__fx-share { animation: none !important; } }
`

export function DiamondPercentIcon({ size = 24, animate, className, ...props }: DiamondPercentIconProps) {
  const id = `la-diamond-percent-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-diamond-percent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-inside`}>
          <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
        </clipPath>
        <mask id={`${id}-sign`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M9.2 9.2h.01m5.29.3-5 5m5.2.3h.01" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-diamond-percent__fx-share" pathLength={1} cx="12" cy="12" r="6" transform="rotate(-90 12 12)" stroke="#000" strokeWidth={12} strokeLinecap="butt" />
        </mask>
      </defs>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M9.2 9.2h.01" />
        <path d="m14.5 9.5-5 5" />
        <path d="M14.7 14.8h.01" />
      </g>
      <g clipPath={`url(#${id}-inside)`}>
        <g mask={`url(#${id}-sign)`}>
          <circle className="la-diamond-percent__fx-share" pathLength={1} cx="12" cy="12" r="6" transform="rotate(-90 12 12)" stroke="currentColor" strokeWidth={12} strokeLinecap="butt" />
        </g>
      </g>
    </svg>
  )
}

export default DiamondPercentIcon
