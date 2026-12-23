import type { SVGProps } from 'react'

export interface MarginRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The right edge drives in at the box, and the margin between them shoves the box left before they can touch; both glide home.
const css = `
.la-margin-right:hover .la-margin-right__edge, .la-margin-right.la-on .la-margin-right__edge { animation: la-margin-right-edge 1s linear both; }
.la-margin-right:hover .la-margin-right__box, .la-margin-right.la-on .la-margin-right__box { animation: la-margin-right-box 1s linear both; }
@keyframes la-margin-right-edge {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  14% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 54% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  88%, 100% { transform: none; }
}
@keyframes la-margin-right-box {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  44%, 60% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-right .la-margin-right__edge, .la-margin-right .la-margin-right__box { animation: none !important; } }
`

export function MarginRightIcon({ size = 24, animate, className, ...props }: MarginRightIconProps) {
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
      className={`la-margin-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-right__box" x="9" y="9" width="6" height="6" rx="1" />
      <path className="la-margin-right__edge" d="M21 3v18" />
    </svg>
  )
}

export default MarginRightIcon
