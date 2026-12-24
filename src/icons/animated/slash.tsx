import type { SVGProps } from 'react'

export interface SlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One stroke: the slash is drawn back up into its top corner, then struck down corner to corner in one bold stroke, which
// holds for a beat and thins back to the line.
const css = `
.la-slash:hover .la-slash__slash, .la-slash.la-on .la-slash__slash { animation: la-slash-strike 0.8s both; }
@keyframes la-slash-strike {
  0% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { stroke-width: 2px; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  34% { stroke-width: 4px; stroke-dasharray: .3 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  53%, 71% { stroke-width: 4px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  100% { stroke-width: 2px; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-slash .la-slash__slash { animation: none !important; } }
`

export function SlashIcon({ size = 24, animate, className, ...props }: SlashIconProps) {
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
      className={`la-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-slash__slash" pathLength={1} d="M22 2 2 22" />
    </svg>
  )
}

export default SlashIcon
