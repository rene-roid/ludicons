import type { SVGProps } from 'react'

export interface AlignEndHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-end-horizontal:hover .la-align-end-horizontal__mover, .la-align-end-horizontal.la-on .la-align-end-horizontal__mover { animation: la-align-end-horizontal-drop .75s both; }
.la-align-end-horizontal:hover .la-align-end-horizontal__edge, .la-align-end-horizontal.la-on .la-align-end-horizontal__edge { animation: la-align-end-horizontal-give .75s ease-out both; }
.la-align-end-horizontal:hover .la-align-end-horizontal__other, .la-align-end-horizontal.la-on .la-align-end-horizontal__other { animation: la-align-end-horizontal-hop .75s ease-out both; }
@keyframes la-align-end-horizontal-drop {
  0% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  42% { transform: none; animation-timing-function: ease-out; }
  58% { transform: translateY(-1.1px); animation-timing-function: ease-in; }
  72%, 100% { transform: none; }
}
@keyframes la-align-end-horizontal-give {
  0%, 40%, 78%, 100% { transform: none; }
  50% { transform: translateY(1px); }
  64% { transform: translateY(-0.3px); }
}
@keyframes la-align-end-horizontal-hop {
  0%, 42%, 68%, 88%, 100% { transform: none; }
  54% { transform: translateY(-1px); }
  78% { transform: translateY(-0.3px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-end-horizontal .la-align-end-horizontal__mover, .la-align-end-horizontal .la-align-end-horizontal__edge, .la-align-end-horizontal .la-align-end-horizontal__other { animation: none !important; } }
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
      <rect className="la-align-end-horizontal__other" width="6" height="16" x="4" y="2" rx="2" />
      <rect className="la-align-end-horizontal__mover" width="6" height="9" x="14" y="9" rx="2" />
      <path className="la-align-end-horizontal__edge" d="M22 22H2" />
    </svg>
  )
}

export default AlignEndHorizontalIcon
