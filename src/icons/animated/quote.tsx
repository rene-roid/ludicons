import type { SVGProps } from 'react'

export interface QuoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unquote, quote: closing marks are opening marks upside down, so the pair winds back and snaps half a turn into opening
// marks, holds while something is said, then snaps on round into closing marks again.
const css = `
.la-quote .la-quote__marks { transform-box: view-box; transform-origin: 12.5px 12px; }
.la-quote:hover .la-quote__marks, .la-quote.la-on .la-quote__marks { animation: la-quote-snap 1.1s both; }
@keyframes la-quote-snap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateX(-.5px) rotate(-16deg) scale(.86); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  38%, 54% { transform: translateX(-.5px) rotate(180deg) scale(.86); animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  78% { transform: translateX(-.5px) rotate(360deg) scale(.86); animation-timing-function: ease-out; }
  92%, 99% { transform: rotate(360deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-quote .la-quote__marks { animation: none !important; } }
`

export function QuoteIcon({ size = 24, animate, className, ...props }: QuoteIconProps) {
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
      className={`la-quote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-quote__marks">
        <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      </g>
    </svg>
  )
}

export default QuoteIcon
