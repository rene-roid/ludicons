import type { SVGProps } from 'react'

export interface AlignHorizontalSpaceBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All the space goes in between: the two boxes draw back against their walls, the gap between them opens wide, and
// they ease out to full size.
const css = `
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__box-a, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__box-a { animation: la-align-horizontal-space-between-box-a .9s both; }
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__box-b, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__box-b { animation: la-align-horizontal-space-between-box-b .9s both; }
@keyframes la-align-horizontal-space-between-box-a {
  0% { x: 3px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 3px; y: 5px; width: 3px; height: 14px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 3px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-space-between-box-b {
  0% { x: 15px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 18px; y: 7px; width: 3px; height: 10px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 15px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-space-between .la-align-horizontal-space-between__box-a, .la-align-horizontal-space-between .la-align-horizontal-space-between__box-b { animation: none !important; } }
`

export function AlignHorizontalSpaceBetweenIcon({ size = 24, animate, className, ...props }: AlignHorizontalSpaceBetweenIconProps) {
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
      className={`la-align-horizontal-space-between${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-space-between__box-a" width="6" height="14" x="3" y="5" rx="2" />
      <rect className="la-align-horizontal-space-between__box-b" width="6" height="10" x="15" y="7" rx="2" />
      <path d="M3 2v20" />
      <path d="M21 2v20" />
    </svg>
  )
}

export default AlignHorizontalSpaceBetweenIcon
