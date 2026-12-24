import { type SVGProps } from 'react'

export interface SquareAsteriskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A fan: the two slanted strokes swing up into the upright one until a single line is left, and fan out from it again
// into six arms.
const css = `
.la-square-asterisk .la-square-asterisk__up, .la-square-asterisk .la-square-asterisk__down { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-asterisk:hover .la-square-asterisk__up, .la-square-asterisk.la-on .la-square-asterisk__up { animation: la-square-asterisk-up 0.9s both; }
.la-square-asterisk:hover .la-square-asterisk__down, .la-square-asterisk.la-on .la-square-asterisk__down { animation: la-square-asterisk-down 0.9s both; }
@keyframes la-square-asterisk-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: rotate(-60.3deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  88.89%, 100% { transform: none; }
}
@keyframes la-square-asterisk-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: rotate(60.3deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  88.89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-asterisk .la-square-asterisk__up, .la-square-asterisk .la-square-asterisk__down { animation: none !important; } }
`

export function SquareAsteriskIcon({ size = 24, animate, className, ...props }: SquareAsteriskIconProps) {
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
      className={`la-square-asterisk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M12 8v8" />
      <path className="la-square-asterisk__up" d="m8.5 14 7-4" />
      <path className="la-square-asterisk__down" d="m8.5 10 7 4" />
    </svg>
  )
}

export default SquareAsteriskIcon
