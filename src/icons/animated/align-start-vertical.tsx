import type { SVGProps } from 'react'

export interface AlignStartVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-start-vertical:hover .la-align-start-vertical__mover, .la-align-start-vertical.la-on .la-align-start-vertical__mover { animation: la-align-start-vertical-drop .75s both; }
.la-align-start-vertical:hover .la-align-start-vertical__edge, .la-align-start-vertical.la-on .la-align-start-vertical__edge { animation: la-align-start-vertical-give .75s ease-out both; }
.la-align-start-vertical:hover .la-align-start-vertical__other, .la-align-start-vertical.la-on .la-align-start-vertical__other { animation: la-align-start-vertical-hop .75s ease-out both; }
@keyframes la-align-start-vertical-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateX(5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  42%, 100% { transform: none; }
}
@keyframes la-align-start-vertical-give {
  0% { transform: none; }
  40% { transform: none; }
  50% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  74%, 100% { transform: none; }
}
@keyframes la-align-start-vertical-hop {
  0% { transform: none; }
  42% { transform: none; }
  54% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-start-vertical .la-align-start-vertical__mover, .la-align-start-vertical .la-align-start-vertical__edge, .la-align-start-vertical .la-align-start-vertical__other { animation: none !important; } }
`

export function AlignStartVerticalIcon({ size = 24, animate, className, ...props }: AlignStartVerticalIconProps) {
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
      className={`la-align-start-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-start-vertical__mover" width="9" height="6" x="6" y="14" rx="2" />
      <rect className="la-align-start-vertical__other" width="16" height="6" x="6" y="4" rx="2" />
      <path className="la-align-start-vertical__edge" d="M2 2v20" />
    </svg>
  )
}

export default AlignStartVerticalIcon
