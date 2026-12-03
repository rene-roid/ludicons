import type { SVGProps } from 'react'

export interface AlignEndHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-end-horizontal:hover .la-align-end-horizontal__tall, .la-align-end-horizontal.la-on .la-align-end-horizontal__tall { animation: la-align-end-horizontal-fall .5s both; }
.la-align-end-horizontal:hover .la-align-end-horizontal__short, .la-align-end-horizontal.la-on .la-align-end-horizontal__short { animation: la-align-end-horizontal-fall .5s .08s both; }
@keyframes la-align-end-horizontal-fall {
  0%   { transform: translateY(-6px); opacity: 0; animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  15%  { opacity: 1; }
  50%  { transform: none; animation-timing-function: ease-out; }
  72%  { transform: translateY(-1.2px); animation-timing-function: ease-in; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-end-horizontal .la-align-end-horizontal__tall, .la-align-end-horizontal .la-align-end-horizontal__short { animation: none !important; } }
`

export function AlignEndHorizontalIcon({ size = 24, animate, className, ...props }: AlignEndHorizontalIconProps) {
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
      className={`la-align-end-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-end-horizontal__tall" width="6" height="16" x="4" y="2" rx="2" />
      <rect className="la-align-end-horizontal__short" width="6" height="9" x="14" y="9" rx="2" />
      <path d="M22 22H2" />
    </svg>
  )
}

export default AlignEndHorizontalIcon
