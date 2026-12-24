import type { SVGProps } from 'react'

export interface TypeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a letter: the arms draw in until the T is a text cursor, the cursor blinks, and the T is typed as the arms run
// back out.
const css = `
.la-type:hover .la-type__caret, .la-type.la-on .la-type__caret { animation: la-type-caret 1s both; }
.la-type:hover .la-type__arms, .la-type.la-on .la-type__arms { animation: la-type-arms 1s both; }
@keyframes la-type-caret {
  0%, 34% { opacity: 1; animation-timing-function: linear; }
  39%, 46% { opacity: .2; animation-timing-function: linear; }
  51%, 100% { opacity: 1; }
}
@keyframes la-type-arms {
  0% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 57% { stroke-dasharray: .284 3; stroke-dashoffset: -.358; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94%, 100% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-type .la-type__caret, .la-type .la-type__arms { animation: none !important; } }
`

export function TypeIcon({ size = 24, animate, className, ...props }: TypeIconProps) {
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
      className={`la-type${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-type__caret">
        <path d="M12 4v16" />
        <path className="la-type__arms" pathLength={1} d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
        <path d="M9 20h6" />
      </g>
    </svg>
  )
}

export default TypeIcon
