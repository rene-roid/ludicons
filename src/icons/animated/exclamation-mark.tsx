import { type SVGProps } from 'react'

export interface ExclamationMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: the stem draws up, then comes down hard to its full length, stem and dot stand in heavy type for a beat,
// and ease back to their normal weight.
const css = `
.la-exclamation-mark:hover .la-exclamation-mark__stem, .la-exclamation-mark.la-on .la-exclamation-mark__stem { animation: la-exclamation-mark-stem 0.95s both; }
.la-exclamation-mark:hover .la-exclamation-mark__dot, .la-exclamation-mark.la-on .la-exclamation-mark__dot { animation: la-exclamation-mark-dot 0.95s both; }
@keyframes la-exclamation-mark-stem {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.21%, 29.47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.74; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 3.2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 58.95% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-exclamation-mark-dot {
  0%, 38.95% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.47%, 58.95% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-exclamation-mark .la-exclamation-mark__stem, .la-exclamation-mark .la-exclamation-mark__dot { animation: none !important; } }
`

export function ExclamationMarkIcon({ size = 24, animate, className, ...props }: ExclamationMarkIconProps) {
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
      className={`la-exclamation-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-exclamation-mark__stem" pathLength={1} d="M12 15V4" />
      <path className="la-exclamation-mark__dot" d="M12 20h.01" />
    </svg>
  )
}

export default ExclamationMarkIcon
