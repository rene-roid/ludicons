import { type SVGProps } from 'react'

export interface LinkHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the two halves close round the pin into one link, which grips it tight for a moment, and then they ease
// apart again (shared by link-*).
const css = `
.la-link-horizontal:hover .la-link-horizontal__near, .la-link-horizontal.la-on .la-link-horizontal__near { animation: la-link-horizontal-near 0.9s both; }
.la-link-horizontal:hover .la-link-horizontal__far, .la-link-horizontal.la-on .la-link-horizontal__far { animation: la-link-horizontal-far 0.9s both; }
.la-link-horizontal:hover .la-link-horizontal__pin, .la-link-horizontal.la-on .la-link-horizontal__pin { animation: la-link-horizontal-pin 0.9s both; }
@keyframes la-link-horizontal-near {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.33%, 53.33% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-link-horizontal-far {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.33%, 53.33% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-link-horizontal-pin {
  0%, 18.89% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.56%, 53.33% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal .la-link-horizontal__near, .la-link-horizontal .la-link-horizontal__far, .la-link-horizontal .la-link-horizontal__pin { animation: none !important; } }
`

export function LinkHorizontalIcon({ size = 24, animate, className, ...props }: LinkHorizontalIconProps) {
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
      className={`la-link-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-link-horizontal__near" d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path className="la-link-horizontal__far" d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <line className="la-link-horizontal__pin" x1="8" x2="16" y1="12" y2="12" />
    </svg>
  )
}

export default LinkHorizontalIcon
