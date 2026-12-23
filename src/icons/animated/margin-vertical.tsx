import type { SVGProps } from 'react'

export interface MarginVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The top edge drives in and its margin shoves the box down, then the bottom edge shoves it back up, and it ends up centred between them.
const css = `
.la-margin-vertical:hover .la-margin-vertical__edge-a, .la-margin-vertical.la-on .la-margin-vertical__edge-a { animation: la-margin-vertical-edge-a 1.15s linear both; }
.la-margin-vertical:hover .la-margin-vertical__edge-b, .la-margin-vertical.la-on .la-margin-vertical__edge-b { animation: la-margin-vertical-edge-b 1.15s linear both; }
.la-margin-vertical:hover .la-margin-vertical__box, .la-margin-vertical.la-on .la-margin-vertical__box { animation: la-margin-vertical-box 1.15s linear both; }
@keyframes la-margin-vertical-edge-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  10% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  24%, 34% { transform: translateY(3.5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  54% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  64%, 72% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  94%, 100% { transform: none; }
}
@keyframes la-margin-vertical-edge-b {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  30%, 42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  56%, 68% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  94%, 100% { transform: none; }
}
@keyframes la-margin-vertical-box {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  33%, 45% { transform: translateY(3px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  65%, 72% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-vertical .la-margin-vertical__edge-a, .la-margin-vertical .la-margin-vertical__edge-b, .la-margin-vertical .la-margin-vertical__box { animation: none !important; } }
`

export function MarginVerticalIcon({ size = 24, animate, className, ...props }: MarginVerticalIconProps) {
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
      className={`la-margin-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-vertical__box" x="9" y="9" width="6" height="6" rx="1" />
      <path className="la-margin-vertical__edge-b" d="M3 21h18" />
      <path className="la-margin-vertical__edge-a" d="M3 3h18" />
    </svg>
  )
}

export default MarginVerticalIcon
