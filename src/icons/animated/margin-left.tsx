import type { SVGProps } from 'react'

export interface MarginLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The left edge drives in at the box, and the margin between them shoves the box right before they can touch; both glide home.
const css = `
.la-margin-left:hover .la-margin-left__edge, .la-margin-left.la-on .la-margin-left__edge { animation: la-margin-left-edge 1s linear both; }
.la-margin-left:hover .la-margin-left__box, .la-margin-left.la-on .la-margin-left__box { animation: la-margin-left-box 1s linear both; }
@keyframes la-margin-left-edge {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  14% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 54% { transform: translateX(5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  88%, 100% { transform: none; }
}
@keyframes la-margin-left-box {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  44%, 60% { transform: translateX(6px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-left .la-margin-left__edge, .la-margin-left .la-margin-left__box { animation: none !important; } }
`

export function MarginLeftIcon({ size = 24, animate, className, ...props }: MarginLeftIconProps) {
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
      className={`la-margin-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-left__box" x="9" y="9" width="6" height="6" rx="1" />
      <path className="la-margin-left__edge" d="M3 3v18" />
    </svg>
  )
}

export default MarginLeftIcon
