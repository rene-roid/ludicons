import { type SVGProps } from 'react'

export interface LinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the two halves close round the pin into one link, which grips it tight for a moment, and then they ease
// apart again (shared by link-*).
const css = `
.la-link:hover .la-link__near, .la-link.la-on .la-link__near { animation: la-link-near 0.9s both; }
.la-link:hover .la-link__far, .la-link.la-on .la-link__far { animation: la-link-far 0.9s both; }
.la-link:hover .la-link__pin, .la-link.la-on .la-link__pin { animation: la-link-pin 0.9s both; }
@keyframes la-link-near {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.33%, 53.33% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-link-far {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.33%, 53.33% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-link-pin {
  0%, 18.89% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.56%, 53.33% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-link .la-link__near, .la-link .la-link__far, .la-link .la-link__pin { animation: none !important; } }
`

export function LinkIcon({ size = 24, animate, className, ...props }: LinkIconProps) {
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
      className={`la-link${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-link__near" d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      <path className="la-link__far" d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      <path className="la-link__pin" d="m9 15 6-6" />
    </svg>
  )
}

export default LinkIcon
