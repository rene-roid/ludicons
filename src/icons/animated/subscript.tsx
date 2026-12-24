import type { SVGProps } from 'react'

export interface SubscriptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set as subscript: the 2 goes back to a plain full-size figure on the same line as the x, stands there for a beat,
// and is then set small below the line. Its stroke thins as it grows, so its weight never changes.
const css = `
.la-subscript .la-subscript__two { transform-box: view-box; transform-origin: 0 0; }
.la-subscript:hover .la-subscript__two, .la-subscript.la-on .la-subscript__two { animation: la-subscript-two 0.9s both; }
@keyframes la-subscript-two {
  0% { transform: translate(0px, 0px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.44%, 52.22% { transform: translate(-6.3px, -12.65px) scale(1.35); stroke-width: 1.48px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  93.33%, 100% { transform: translate(0px, 0px) scale(1); stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-subscript .la-subscript__two { animation: none !important; } }
`

export function SubscriptIcon({ size = 24, animate, className, ...props }: SubscriptIconProps) {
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
      className={`la-subscript${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m4 5 8 8" />
      <path d="m12 5-8 8" />
      <path className="la-subscript__two" d="M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" />
    </svg>
  )
}

export default SubscriptIcon
