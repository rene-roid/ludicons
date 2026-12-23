import type { SVGProps } from 'react'

export interface AlignHorizontalSpaceBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All the space goes in between: the two boxes reach out from their walls and shut like lift doors, then slide wide
// open, pressed flat against the walls, and ease back to leave the gap in the middle.
const css = `
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__door-a, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__door-a { animation: la-align-horizontal-space-between-door-a 1.05s both; }
.la-align-horizontal-space-between:hover .la-align-horizontal-space-between__door-b, .la-align-horizontal-space-between.la-on .la-align-horizontal-space-between__door-b { animation: la-align-horizontal-space-between-door-b 1.05s both; }
@keyframes la-align-horizontal-space-between-door-a {
  0% { x: 3px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  26%, 38% { x: 3px; y: 5px; width: 9px; height: 14px; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  58%, 64% { x: 3px; y: 5px; width: 3.2px; height: 14px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { x: 3px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-space-between-door-b {
  0% { x: 15px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  26%, 38% { x: 12px; y: 7px; width: 9px; height: 10px; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  58%, 64% { x: 17.8px; y: 7px; width: 3.2px; height: 10px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { x: 15px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-space-between .la-align-horizontal-space-between__door-a, .la-align-horizontal-space-between .la-align-horizontal-space-between__door-b { animation: none !important; } }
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
      <rect className="la-align-horizontal-space-between__door-a" width="6" height="14" x="3" y="5" rx="2" />
      <rect className="la-align-horizontal-space-between__door-b" width="6" height="10" x="15" y="7" rx="2" />
      <path d="M3 2v20" />
      <path d="M21 2v20" />
    </svg>
  )
}

export default AlignHorizontalSpaceBetweenIcon
