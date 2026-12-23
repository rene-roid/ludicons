import type { SVGProps } from 'react'

export interface AlignVerticalSpaceBetweenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All the space goes in between: the two boxes reach out from their walls and shut like lift doors, then slide wide
// open, pressed flat against the walls, and ease back to leave the gap in the middle.
const css = `
.la-align-vertical-space-between:hover .la-align-vertical-space-between__door-a, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__door-a { animation: la-align-vertical-space-between-door-a 1.05s both; }
.la-align-vertical-space-between:hover .la-align-vertical-space-between__door-b, .la-align-vertical-space-between.la-on .la-align-vertical-space-between__door-b { animation: la-align-vertical-space-between-door-b 1.05s both; }
@keyframes la-align-vertical-space-between-door-a {
  0% { x: 7px; y: 3px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  26%, 38% { x: 7px; y: 3px; width: 10px; height: 9px; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  58%, 64% { x: 7px; y: 3px; width: 10px; height: 3.2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { x: 7px; y: 3px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-space-between-door-b {
  0% { x: 5px; y: 15px; width: 14px; height: 6px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  26%, 38% { x: 5px; y: 12px; width: 14px; height: 9px; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  58%, 64% { x: 5px; y: 17.8px; width: 14px; height: 3.2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  90%, 100% { x: 5px; y: 15px; width: 14px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-space-between .la-align-vertical-space-between__door-a, .la-align-vertical-space-between .la-align-vertical-space-between__door-b { animation: none !important; } }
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
      <rect className="la-align-vertical-space-between__door-a" width="10" height="6" x="7" y="3" rx="2" />
      <rect className="la-align-vertical-space-between__door-b" width="14" height="6" x="5" y="15" rx="2" />
      <path d="M2 3h20" />
      <path d="M2 21h20" />
    </svg>
  )
}

export default AlignVerticalSpaceBetweenIcon
