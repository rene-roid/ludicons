import type { SVGProps } from 'react'

export interface SquarePaddingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Padding: solid content grows until it pushes the bars flat against the walls and fills the box; the bars drive back to their marks, pressing the content in with them,
// so the space is kept, and the content draws away.
// Bars and content edges move on the same keys, always the same gap apart.
const css = `
.la-square-padding .la-square-padding__fx-content { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-square-padding:hover .la-square-padding__fx-content, .la-square-padding.la-on .la-square-padding__fx-content { animation: la-square-padding-content 1s both; }
.la-square-padding:hover .la-square-padding__bottom, .la-square-padding.la-on .la-square-padding__bottom { animation: la-square-padding-bottom 1s both; }
.la-square-padding:hover .la-square-padding__top, .la-square-padding.la-on .la-square-padding__top { animation: la-square-padding-top 1s both; }
.la-square-padding:hover .la-square-padding__right, .la-square-padding.la-on .la-square-padding__right { animation: la-square-padding-right 1s both; }
.la-square-padding:hover .la-square-padding__left, .la-square-padding.la-on .la-square-padding__left { animation: la-square-padding-left 1s both; }
@keyframes la-square-padding-content {
  0% { opacity: 1; transform: scale(0, 0); animation-timing-function: linear; }
  14% { opacity: 1; transform: scale(0.3846, 0.3846); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 80% { opacity: 1; transform: scale(0.3846, 0.3846); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94% { opacity: 1; transform: scale(0, 0); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: scale(0, 0); }
}
@keyframes la-square-padding-bottom {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-square-padding-top {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-square-padding-right {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-square-padding-left {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 44% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-padding .la-square-padding__fx-content, .la-square-padding .la-square-padding__bottom, .la-square-padding .la-square-padding__top, .la-square-padding .la-square-padding__right, .la-square-padding .la-square-padding__left { animation: none !important; } }
`

export function SquarePaddingIcon({ size = 24, animate, className, ...props }: SquarePaddingIconProps) {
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
      className={`la-square-padding${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <rect className="la-square-padding__fx-content" x="5.5" y="5.5" width="13" height="13" rx=".5" fill="currentColor" stroke="none" />
      <path className="la-square-padding__bottom" d="M14 17h-4" />
      <path className="la-square-padding__top" d="M14 7h-4" />
      <path className="la-square-padding__right" d="M17 14v-4" />
      <path className="la-square-padding__left" d="M7 14v-4" />
    </svg>
  )
}

export default SquarePaddingIcon
