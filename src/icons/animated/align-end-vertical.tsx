import type { SVGProps } from 'react'

export interface AlignEndVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-end-vertical:hover .la-align-end-vertical__long, .la-align-end-vertical.la-on .la-align-end-vertical__long { animation: la-align-end-vertical-hit .5s both; }
.la-align-end-vertical:hover .la-align-end-vertical__short, .la-align-end-vertical.la-on .la-align-end-vertical__short { animation: la-align-end-vertical-hit .5s .08s both; }
@keyframes la-align-end-vertical-hit {
  0%   { transform: translateX(-6px); opacity: 0; animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  15%  { opacity: 1; }
  50%  { transform: none; animation-timing-function: ease-out; }
  72%  { transform: translateX(-1.2px); animation-timing-function: ease-in; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-end-vertical .la-align-end-vertical__long, .la-align-end-vertical .la-align-end-vertical__short { animation: none !important; } }
`

export function AlignEndVerticalIcon({ size = 24, animate, className, ...props }: AlignEndVerticalIconProps) {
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
      className={`la-align-end-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-end-vertical__long" width="16" height="6" x="2" y="4" rx="2" />
      <rect className="la-align-end-vertical__short" width="9" height="6" x="9" y="14" rx="2" />
      <path d="M22 22V2" />
    </svg>
  )
}

export default AlignEndVerticalIcon
