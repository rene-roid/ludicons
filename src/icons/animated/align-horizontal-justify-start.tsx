import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed against the line: the boxes slim down and stack up tight beside it, the nearer one first, then ease back out
// to their places.
const css = `
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__box-a, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__box-a { animation: la-align-horizontal-justify-start-box-a .9s both; }
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__box-b, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__box-b { animation: la-align-horizontal-justify-start-box-b .9s both; }
@keyframes la-align-horizontal-justify-start-box-a {
  0% { x: 6px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 50% { x: 5.4px; y: 5px; width: 3px; height: 14px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 6px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-justify-start-box-b {
  0%, 6% { x: 16px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 44% { x: 11.8px; y: 7px; width: 3px; height: 10px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  93%, 100% { x: 16px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-start .la-align-horizontal-justify-start__box-a, .la-align-horizontal-justify-start .la-align-horizontal-justify-start__box-b { animation: none !important; } }
`

export function AlignHorizontalJustifyStartIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyStartIconProps) {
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
      className={`la-align-horizontal-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-start__box-a" width="6" height="14" x="6" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-start__box-b" width="6" height="10" x="16" y="7" rx="2" />
      <path d="M2 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyStartIcon
