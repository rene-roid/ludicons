import type { SVGProps } from 'react'

export interface SquarePaddingRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Padding: solid content grows towards the bar and pushes it flat against the wall and fills the box; the bar drives back to its mark, pressing the content in with it,
// so the space is kept, and the content draws away.
// Bar and content edge move on the same keys, always the same gap apart.
const css = `
.la-square-padding-right .la-square-padding-right__fx-content { transform-box: view-box; transform-origin: 5.5px 12px; opacity: 0; }
.la-square-padding-right:hover .la-square-padding-right__fx-content, .la-square-padding-right.la-on .la-square-padding-right__fx-content { animation: la-square-padding-right-content 1s both; }
.la-square-padding-right:hover .la-square-padding-right__right, .la-square-padding-right.la-on .la-square-padding-right__right { animation: la-square-padding-right-right 1s both; }
@keyframes la-square-padding-right-content {
  0% { opacity: 1; transform: scale(0, 1); animation-timing-function: linear; }
  14% { opacity: 1; transform: scale(0.6923, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 80% { opacity: 1; transform: scale(0.6923, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94% { opacity: 1; transform: scale(0, 1); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: scale(0, 1); }
}
@keyframes la-square-padding-right-right {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-padding-right .la-square-padding-right__fx-content, .la-square-padding-right .la-square-padding-right__right { animation: none !important; } }
`

export function SquarePaddingRightIcon({ size = 24, animate, className, ...props }: SquarePaddingRightIconProps) {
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
      className={`la-square-padding-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <rect className="la-square-padding-right__fx-content" x="5.5" y="5.5" width="13" height="13" rx=".5" fill="currentColor" stroke="none" />
      <path className="la-square-padding-right__right" d="M17 16V8" />
    </svg>
  )
}

export default SquarePaddingRightIcon
