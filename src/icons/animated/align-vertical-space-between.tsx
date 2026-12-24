import type { SVGProps } from 'react'

export interface AlignVerticalSpaceBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All the space goes in between: the two boxes draw back against their walls, the gap between them opens wide, and
// they ease out to full size.
const css = `
.la-align-vertical-space-between:hover .la-align-vertical-space-between__box-a, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__box-a { animation: la-align-vertical-space-between-box-a .9s both; }
.la-align-vertical-space-between:hover .la-align-vertical-space-between__box-b, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__box-b { animation: la-align-vertical-space-between-box-b .9s both; }
@keyframes la-align-vertical-space-between-box-a {
  0% { x: 7px; y: 3px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 7px; y: 3px; width: 10px; height: 3px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 7px; y: 3px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-space-between-box-b {
  0% { x: 5px; y: 15px; width: 14px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 5px; y: 18px; width: 14px; height: 3px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 5px; y: 15px; width: 14px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-space-between .la-align-vertical-space-between__box-a, .la-align-vertical-space-between .la-align-vertical-space-between__box-b { animation: none !important; } }
`

export function AlignVerticalSpaceBetweenIcon({ size = 24, animate, className, ...props }: AlignVerticalSpaceBetweenIconProps) {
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
      className={`la-align-vertical-space-between${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-space-between__box-a" width="10" height="6" x="7" y="3" rx="2" />
      <rect className="la-align-vertical-space-between__box-b" width="14" height="6" x="5" y="15" rx="2" />
      <path d="M2 21h20" />
      <path d="M2 3h20" />
    </svg>
  )
}

export default AlignVerticalSpaceBetweenIcon
