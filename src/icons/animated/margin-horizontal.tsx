import type { SVGProps } from 'react'

export interface MarginHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The left edge drives in and its margin shoves the box right, then the right edge shoves it back left, and it ends up centred between them.
const css = `
.la-margin-horizontal:hover .la-margin-horizontal__edge-a, .la-margin-horizontal.la-on .la-margin-horizontal__edge-a { animation: la-margin-horizontal-edge-a 1.15s linear both; }
.la-margin-horizontal:hover .la-margin-horizontal__edge-b, .la-margin-horizontal.la-on .la-margin-horizontal__edge-b { animation: la-margin-horizontal-edge-b 1.15s linear both; }
.la-margin-horizontal:hover .la-margin-horizontal__box, .la-margin-horizontal.la-on .la-margin-horizontal__box { animation: la-margin-horizontal-box 1.15s linear both; }
@keyframes la-margin-horizontal-edge-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  10% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  24%, 34% { transform: translateX(3.5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  54% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  64%, 72% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  94%, 100% { transform: none; }
}
@keyframes la-margin-horizontal-edge-b {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  30%, 42% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56%, 68% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  94%, 100% { transform: none; }
}
@keyframes la-margin-horizontal-box {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  33%, 45% { transform: translateX(3px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  65%, 72% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-horizontal .la-margin-horizontal__edge-a, .la-margin-horizontal .la-margin-horizontal__edge-b, .la-margin-horizontal .la-margin-horizontal__box { animation: none !important; } }
`

export function MarginHorizontalIcon({ size = 24, animate, className, ...props }: MarginHorizontalIconProps) {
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
      className={`la-margin-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-horizontal__box" x="9" y="9" width="6" height="6" rx="1" />
      <path className="la-margin-horizontal__edge-b" d="M21 3v18" />
      <path className="la-margin-horizontal__edge-a" d="M3 3v18" />
    </svg>
  )
}

export default MarginHorizontalIcon
