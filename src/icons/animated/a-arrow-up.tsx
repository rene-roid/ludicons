import type { SVGProps } from 'react'

export interface AArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-a-arrow-up .la-a-arrow-up__a { transform-box: view-box; transform-origin: 6.5px 16px; }
.la-a-arrow-up:hover .la-arrow, .la-a-arrow-up.la-on .la-arrow { animation: la-a-arrow-up-rise .9s both; }
.la-a-arrow-up:hover .la-a-arrow-up__a, .la-a-arrow-up.la-on .la-a-arrow-up__a { animation: la-a-arrow-up-resize .9s both; }
@keyframes la-a-arrow-up-rise {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateY(2px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38% { transform: translateY(-4px); }
  58% { transform: translateY(-4px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-a-arrow-up-resize {
  0%, 28% { transform: none; animation-timing-function: ease-in-out; }
  46%, 66% { transform: scale(1.14); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-a-arrow-up .la-arrow, .la-a-arrow-up .la-a-arrow-up__a { animation: none !important; } }
`

export function AArrowUpIcon({ size = 24, animate, className, ...props }: AArrowUpIconProps) {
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
      className={`la-a-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow">
        <path d="m14 11 4-4 4 4" />
        <path d="M18 16V7" />
      </g>
      <g className="la-a-arrow-up__a">
        <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </g>
    </svg>
  )
}

export default AArrowUpIcon
