import type { SVGProps } from 'react'

export interface LineHeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More line height: the lines above and below close in until the A is squashed flat between them, then it springs up tall and
// pushes them far apart, and everything eases back to the middle. The A's stroke is adjusted as it is squashed and stretched.
const css = `
.la-line-height .la-line-height__a { transform-box: view-box; transform-origin: 12px 12px; }
.la-line-height:hover .la-line-height__lo, .la-line-height.la-on .la-line-height__lo { animation: la-line-height-lo 0.92s both; }
.la-line-height:hover .la-line-height__hi, .la-line-height.la-on .la-line-height__hi { animation: la-line-height-hi 0.92s both; }
.la-line-height:hover .la-line-height__a, .la-line-height.la-on .la-line-height__a { animation: la-line-height-a 0.92s both; }
@keyframes la-line-height-lo {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateY(3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.609% { transform: translateY(3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 67.391% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.652%, 100% { transform: none; }
}
@keyframes la-line-height-hi {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.609% { transform: translateY(-3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 67.391% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.652%, 100% { transform: none; }
}
@keyframes la-line-height-a {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: scaleY(0.7); stroke-width: 2.3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.609% { transform: scaleY(0.64); stroke-width: 2.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 67.391% { transform: scaleY(1.45); stroke-width: 1.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.652%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-line-height .la-line-height__lo, .la-line-height .la-line-height__hi, .la-line-height .la-line-height__a { animation: none !important; } }
`

export function LineHeightIcon({ size = 24, animate, className, ...props }: LineHeightIconProps) {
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
      className={`la-line-height${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-line-height__a">
        <path d="M15 14H9" />
        <path d="m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      </g>
      <path className="la-line-height__hi" d="M21 21H3" />
      <path className="la-line-height__lo" d="M21 3H3" />
    </svg>
  )
}

export default LineHeightIcon
