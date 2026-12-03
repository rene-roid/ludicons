import type { SVGProps } from 'react'

export interface AlignEndVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-end-vertical:hover .la-align-end-vertical__mover, .la-align-end-vertical.la-on .la-align-end-vertical__mover { animation: la-align-end-vertical-drop .75s both; }
.la-align-end-vertical:hover .la-align-end-vertical__edge, .la-align-end-vertical.la-on .la-align-end-vertical__edge { animation: la-align-end-vertical-give .75s ease-out both; }
.la-align-end-vertical:hover .la-align-end-vertical__other, .la-align-end-vertical.la-on .la-align-end-vertical__other { animation: la-align-end-vertical-hop .75s ease-out both; }
@keyframes la-align-end-vertical-drop {
  0% { transform: translateX(-7px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  42% { transform: none; animation-timing-function: ease-out; }
  58% { transform: translateX(-1.1px); animation-timing-function: ease-in; }
  72%, 100% { transform: none; }
}
@keyframes la-align-end-vertical-give {
  0%, 40%, 78%, 100% { transform: none; }
  50% { transform: translateX(1px); }
  64% { transform: translateX(-0.3px); }
}
@keyframes la-align-end-vertical-hop {
  0%, 42%, 68%, 88%, 100% { transform: none; }
  54% { transform: translateX(-1px); }
  78% { transform: translateX(-0.3px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-end-vertical .la-align-end-vertical__mover, .la-align-end-vertical .la-align-end-vertical__edge, .la-align-end-vertical .la-align-end-vertical__other { animation: none !important; } }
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
      <rect className="la-align-end-vertical__other" width="16" height="6" x="2" y="4" rx="2" />
      <rect className="la-align-end-vertical__mover" width="9" height="6" x="9" y="14" rx="2" />
      <path className="la-align-end-vertical__edge" d="M22 22V2" />
    </svg>
  )
}

export default AlignEndVerticalIcon
