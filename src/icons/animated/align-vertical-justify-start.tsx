import type { SVGProps } from 'react'

export interface AlignVerticalJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed against the line: the boxes slim down and stack up tight beside it, the nearer one first, then ease back out
// to their places.
const css = `
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__box-a, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__box-a { animation: la-align-vertical-justify-start-box-a .9s both; }
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__box-b, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__box-b { animation: la-align-vertical-justify-start-box-b .9s both; }
@keyframes la-align-vertical-justify-start-box-a {
  0% { x: 7px; y: 6px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 50% { x: 7px; y: 5.4px; width: 10px; height: 3px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 7px; y: 6px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-justify-start-box-b {
  0%, 6% { x: 5px; y: 16px; width: 14px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 44% { x: 5px; y: 11.8px; width: 14px; height: 3px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  93%, 100% { x: 5px; y: 16px; width: 14px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-start .la-align-vertical-justify-start__box-a, .la-align-vertical-justify-start .la-align-vertical-justify-start__box-b { animation: none !important; } }
`

export function AlignVerticalJustifyStartIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyStartIconProps) {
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
      className={`la-align-vertical-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-start__box-a" width="10" height="6" x="7" y="6" rx="2" />
      <rect className="la-align-vertical-justify-start__box-b" width="14" height="6" x="5" y="16" rx="2" />
      <path d="M2 2h20" />
    </svg>
  )
}

export default AlignVerticalJustifyStartIcon
