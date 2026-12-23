import type { SVGProps } from 'react'

export interface LineHeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lines above and below close in until the letter is wedged tight between them, then the line height opens out wide and eases to normal.
const css = `
.la-line-height:hover .la-line-height__top, .la-line-height.la-on .la-line-height__top { animation: la-line-height-top 1s linear both; }
.la-line-height:hover .la-line-height__bottom, .la-line-height.la-on .la-line-height__bottom { animation: la-line-height-bottom 1s linear both; }
@keyframes la-line-height-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  30%, 46% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  64%, 76% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  97%, 100% { transform: none; }
}
@keyframes la-line-height-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  30%, 46% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  64%, 76% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-line-height .la-line-height__top, .la-line-height .la-line-height__bottom { animation: none !important; } }
`

export function LineHeightIcon({ size = 24, animate, className, ...props }: LineHeightIconProps) {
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
      className={`la-line-height${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M15 14H9" />
      <path className="la-line-height__bottom" d="M21 21H3" />
      <path className="la-line-height__top" d="M21 3H3" />
      <path d="m8 16 3.453-7.648a.6.6 0 0 1 1.094.001L16 16" />
    </svg>
  )
}

export default LineHeightIcon
