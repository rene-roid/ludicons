import type { SVGProps } from 'react'

export interface ALargeSmallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-a-large-small .la-big, .la-a-large-small .la-small { transform-box: fill-box; transform-origin: 50% 100%; }
.la-a-large-small:hover .la-big, .la-a-large-small.la-on .la-big { animation: la-a-large-small-pop .55s cubic-bezier(.34,1.56,.64,1) both; }
.la-a-large-small:hover .la-small, .la-a-large-small.la-on .la-small { animation: la-a-large-small-pop .55s .12s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-a-large-small-pop {
  0%   { transform: scale(.4); opacity: 0; }
  40%  { opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-a-large-small .la-big, .la-a-large-small .la-small { animation: none !important; } }
`

export function ALargeSmallIcon({ size = 24, animate, className, ...props }: ALargeSmallIconProps) {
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
      className={`la-a-large-small${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-small">
        <path d="m15 16 2.536-7.328a1.02 1.02 1 0 1 1.928 0L22 16" />
        <path d="M15.697 14h5.606" />
      </g>
      <g className="la-big">
        <path d="m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16" />
        <path d="M3.304 13h6.392" />
      </g>
    </svg>
  )
}

export default ALargeSmallIcon
