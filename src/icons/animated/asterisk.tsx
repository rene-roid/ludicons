import { type SVGProps } from 'react'

export interface AsteriskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A fan: the two slanted strokes swing up into the upright one until a single line is left, and fan out from it again
// into six arms.
const css = `
.la-asterisk .la-asterisk__down, .la-asterisk .la-asterisk__up { transform-box: view-box; transform-origin: 12px 12px;; }
.la-asterisk:hover .la-asterisk__down, .la-asterisk.la-on .la-asterisk__down { animation: la-asterisk-down 0.9s both; }
.la-asterisk:hover .la-asterisk__up, .la-asterisk.la-on .la-asterisk__up { animation: la-asterisk-up 0.9s both; }
@keyframes la-asterisk-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: rotate(-60deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-asterisk-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: rotate(60deg); animation-timing-function: cubic-bezier(.3, 0, .15, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-asterisk .la-asterisk__down, .la-asterisk .la-asterisk__up { animation: none !important; } }
`

export function AsteriskIcon({ size = 24, animate, className, ...props }: AsteriskIconProps) {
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
      className={`la-asterisk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 5v14" />
      <path className="la-asterisk__down" d="m18.065 8.496-12.125 7" />
      <path className="la-asterisk__up" d="m5.94 8.504 12.125 7" />
    </svg>
  )
}

export default AsteriskIcon
