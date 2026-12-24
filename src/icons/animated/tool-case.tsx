import { type SVGProps, useId } from 'react'

export interface ToolCaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed and to hand: the two tools drop down into the case one after the other, and come up out of it again, first
// one, then the other.
const css = `
.la-tool-case:hover .la-tool-case__tool-1, .la-tool-case.la-on .la-tool-case__tool-1 { animation: la-tool-case-tool-1 1s both; }
.la-tool-case:hover .la-tool-case__tool-2, .la-tool-case.la-on .la-tool-case__tool-2 { animation: la-tool-case-tool-2 1s both; }
@keyframes la-tool-case-tool-1 {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 35% { transform: translate(0px, 9.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-tool-case-tool-2 {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 58% { transform: translate(0px, 9.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tool-case .la-tool-case__tool-1, .la-tool-case .la-tool-case__tool-2 { animation: none !important; } }
`

export function ToolCaseIcon({ size = 24, animate, className, ...props }: ToolCaseIconProps) {
  const id = `la-tool-case-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tool-case${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-over`}>
          <path d="M0 0h24v11.8H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-over)`}>
        <path className="la-tool-case__tool-2" d="m14.5 4.058.571-1.429a1 1 0 0 1 1.3-.558l5 2a1 1 0 0 1 .549.534.88.88 0 0 1 .01.765l-2.332 5.83" />
        <path className="la-tool-case__tool-1" d="M15.634 11a2 2 0 0 0-.186-.34l-1.17-1.757 1.31-1.656a2 2 0 0 0-2.109-3.165l-2.032.57-1.17-1.758a2 2 0 0 0-3.664 1.028l-.086 2.11-2.032.568a2 2 0 0 0-.155 3.8l1.617.6" />
      </g>
      <path d="M4 12.006A1 1 0 0 1 4.994 11H19a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M10 15h4" />
    </svg>
  )
}

export default ToolCaseIcon
