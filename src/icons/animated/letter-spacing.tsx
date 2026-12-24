import type { SVGProps } from 'react'

export interface LetterSpacingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More letter spacing: the margins close in until the A is squeezed thin between them, then it spreads out wide and pushes
// them far apart, and everything eases back to the middle. The A's stroke is adjusted as it is squeezed and stretched.
const css = `
.la-letter-spacing .la-letter-spacing__a { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-spacing:hover .la-letter-spacing__lo, .la-letter-spacing.la-on .la-letter-spacing__lo { animation: la-letter-spacing-lo 0.92s both; }
.la-letter-spacing:hover .la-letter-spacing__hi, .la-letter-spacing.la-on .la-letter-spacing__hi { animation: la-letter-spacing-hi 0.92s both; }
.la-letter-spacing:hover .la-letter-spacing__a, .la-letter-spacing.la-on .la-letter-spacing__a { animation: la-letter-spacing-a 0.92s both; }
@keyframes la-letter-spacing-lo {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateX(3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.609% { transform: translateX(3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 67.391% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.652%, 100% { transform: none; }
}
@keyframes la-letter-spacing-hi {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.609% { transform: translateX(-3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 67.391% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.652%, 100% { transform: none; }
}
@keyframes la-letter-spacing-a {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: scaleX(0.7); stroke-width: 2.3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.609% { transform: scaleX(0.64); stroke-width: 2.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 67.391% { transform: scaleX(1.45); stroke-width: 1.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.652%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-spacing .la-letter-spacing__lo, .la-letter-spacing .la-letter-spacing__hi, .la-letter-spacing .la-letter-spacing__a { animation: none !important; } }
`

export function LetterSpacingIcon({ size = 24, animate, className, ...props }: LetterSpacingIconProps) {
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
      className={`la-letter-spacing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-spacing__a">
        <path d="M15 14H9" />
        <path d="m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
      </g>
      <path className="la-letter-spacing__hi" d="M21 3v18" />
      <path className="la-letter-spacing__lo" d="M3 3v18" />
    </svg>
  )
}

export default LetterSpacingIcon
