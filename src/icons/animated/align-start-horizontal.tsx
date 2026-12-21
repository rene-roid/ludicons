import type { SVGProps } from 'react'

export interface AlignStartHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-start-horizontal:hover .la-align-start-horizontal__mover, .la-align-start-horizontal.la-on .la-align-start-horizontal__mover { animation: la-align-start-horizontal-drop .75s both; }
.la-align-start-horizontal:hover .la-align-start-horizontal__edge, .la-align-start-horizontal.la-on .la-align-start-horizontal__edge { animation: la-align-start-horizontal-give .75s ease-out both; }
.la-align-start-horizontal:hover .la-align-start-horizontal__other, .la-align-start-horizontal.la-on .la-align-start-horizontal__other { animation: la-align-start-horizontal-hop .75s ease-out both; }
@keyframes la-align-start-horizontal-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translateY(5px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  42%, 100% { transform: none; }
}
@keyframes la-align-start-horizontal-give {
  0% { transform: none; }
  40% { transform: none; }
  50% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  74%, 100% { transform: none; }
}
@keyframes la-align-start-horizontal-hop {
  0% { transform: none; }
  42% { transform: none; }
  54% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-start-horizontal .la-align-start-horizontal__mover, .la-align-start-horizontal .la-align-start-horizontal__edge, .la-align-start-horizontal .la-align-start-horizontal__other { animation: none !important; } }
`

export function AlignStartHorizontalIcon({ size = 24, animate, className, ...props }: AlignStartHorizontalIconProps) {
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
      className={`la-align-start-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-start-horizontal__other" width="6" height="16" x="4" y="6" rx="2" />
      <rect className="la-align-start-horizontal__mover" width="6" height="9" x="14" y="6" rx="2" />
      <path className="la-align-start-horizontal__edge" d="M22 2H2" />
    </svg>
  )
}

export default AlignStartHorizontalIcon
