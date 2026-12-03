import type { SVGProps } from 'react'

export interface AArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-a-arrow-down:hover .la-arrow, .la-a-arrow-down.la-on .la-arrow { animation: la-a-arrow-down-drop .6s cubic-bezier(.34,1.4,.64,1) both; }
@keyframes la-a-arrow-down-drop {
  0%   { transform: translateY(-9px); opacity: 0; }
  40%  { opacity: 1; }
  100% { transform: translateY(0); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-a-arrow-down .la-arrow { animation: none !important; } }
`

export function AArrowDownIcon({ size = 24, animate, className, ...props }: AArrowDownIconProps) {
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
      className={`la-a-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow">
        <path d="m14 12 4 4 4-4" />
        <path d="M18 16V7" />
      </g>
      <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
      <path d="M3.304 13h6.392" />
    </svg>
  )
}

export default AArrowDownIcon
