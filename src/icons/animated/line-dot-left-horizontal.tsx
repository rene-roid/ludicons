import { useId, type SVGProps } from 'react'

export interface LineDotLeftHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dot is a slider: it draws back, zips along its line to the right end, holds, and slides home.
const css = `
.la-line-dot-left-horizontal__fx-track { opacity: 0; }
.la-line-dot-left-horizontal:hover .la-line-dot-left-horizontal__dot, .la-line-dot-left-horizontal.la-on .la-line-dot-left-horizontal__dot { animation: la-line-dot-left-horizontal-dot .95s linear both; }
.la-line-dot-left-horizontal:hover .la-line-dot-left-horizontal__fx-track, .la-line-dot-left-horizontal.la-on .la-line-dot-left-horizontal__fx-track { animation: la-line-dot-left-horizontal-track .95s linear both; }
@keyframes la-line-dot-left-horizontal-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  14% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  48%, 60% { transform: translateX(12px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  96%, 100% { transform: none; }
}
@keyframes la-line-dot-left-horizontal-track {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-line-dot-left-horizontal .la-line-dot-left-horizontal__dot, .la-line-dot-left-horizontal .la-line-dot-left-horizontal__fx-track { animation: none !important; } }
`

export function LineDotLeftHorizontalIcon({ size = 24, animate, className, ...props }: LineDotLeftHorizontalIconProps) {
  const maskId = `la-line-dot-left-horizontal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-line-dot-left-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-line-dot-left-horizontal__dot" cx="6" cy="12" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path d="M9 12h12" />
        <path className="la-line-dot-left-horizontal__fx-track" d="M3 12h6" />
      </g>
      <circle className="la-line-dot-left-horizontal__dot" cx="6" cy="12" r="3" />
    </svg>
  )
}

export default LineDotLeftHorizontalIcon
