import type { SVGProps } from 'react'

export interface SquarePaddingVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Padding: solid content grows until it pushes the bars flat against the walls and fills the box; the bars drive back to their marks, pressing the content in with them,
// so the space is kept, and the content draws away.
// Bars and content edges move on the same keys, always the same gap apart.
const css = `
.la-square-padding-vertical .la-square-padding-vertical__fx-content { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-square-padding-vertical:hover .la-square-padding-vertical__fx-content, .la-square-padding-vertical.la-on .la-square-padding-vertical__fx-content { animation: la-square-padding-vertical-content 1s both; }
.la-square-padding-vertical:hover .la-square-padding-vertical__bottom, .la-square-padding-vertical.la-on .la-square-padding-vertical__bottom { animation: la-square-padding-vertical-bottom 1s both; }
.la-square-padding-vertical:hover .la-square-padding-vertical__top, .la-square-padding-vertical.la-on .la-square-padding-vertical__top { animation: la-square-padding-vertical-top 1s both; }
@keyframes la-square-padding-vertical-content {
  0% { opacity: 1; transform: scale(1, 0); animation-timing-function: linear; }
  14% { opacity: 1; transform: scale(1, 0.3846); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 80% { opacity: 1; transform: scale(1, 0.3846); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94% { opacity: 1; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: scale(1, 0); }
}
@keyframes la-square-padding-vertical-bottom {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-top {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-padding-vertical .la-square-padding-vertical__fx-content, .la-square-padding-vertical .la-square-padding-vertical__bottom, .la-square-padding-vertical .la-square-padding-vertical__top { animation: none !important; } }
`

export function SquarePaddingVerticalIcon({ size = 24, animate, className, ...props }: SquarePaddingVerticalIconProps) {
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
      className={`la-square-padding-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <rect className="la-square-padding-vertical__fx-content" x="5.5" y="5.5" width="13" height="13" rx=".5" fill="currentColor" stroke="none" />
      <path className="la-square-padding-vertical__bottom" d="M8 17h8" />
      <path className="la-square-padding-vertical__top" d="M8 7h8" />
    </svg>
  )
}

export default SquarePaddingVerticalIcon
