import type { SVGProps } from 'react'

export interface MarginTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The top edge drives in at the box, and the margin between them shoves the box down before they can touch; both glide home.
const css = `
.la-margin-top:hover .la-margin-top__edge, .la-margin-top.la-on .la-margin-top__edge { animation: la-margin-top-edge 1s linear both; }
.la-margin-top:hover .la-margin-top__box, .la-margin-top.la-on .la-margin-top__box { animation: la-margin-top-box 1s linear both; }
@keyframes la-margin-top-edge {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  14% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 54% { transform: translateY(5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  88%, 100% { transform: none; }
}
@keyframes la-margin-top-box {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  44%, 60% { transform: translateY(6px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-top .la-margin-top__edge, .la-margin-top .la-margin-top__box { animation: none !important; } }
`

export function MarginTopIcon({ size = 24, animate, className, ...props }: MarginTopIconProps) {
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
      className={`la-margin-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-top__box" x="9" y="9" width="6" height="6" rx="1" />
      <path className="la-margin-top__edge" d="M3 3h18" />
    </svg>
  )
}

export default MarginTopIcon
