import type { SVGProps } from 'react'

export interface TextQuoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quoted: the bar is drawn up and the two lines slip back to the margin; then the bar drives down like a gate and
// knocks one line, then the other, into the indent.
const css = `
.la-text-quote:hover .la-text-quote__bar, .la-text-quote.la-on .la-text-quote__bar { animation: la-text-quote-bar 1.05s both; }
.la-text-quote:hover .la-text-quote__row-1, .la-text-quote.la-on .la-text-quote__row-1 { animation: la-text-quote-row-1 1.05s both; }
.la-text-quote:hover .la-text-quote__row-2, .la-text-quote.la-on .la-text-quote__row-2 { animation: la-text-quote-row-2 1.05s both; }
@keyframes la-text-quote-bar {
  0% { opacity: 1; stroke-dasharray: 1.06 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22%, 48% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: cubic-bezier(.4, 0, .8, 1); }
  64%, 100% { opacity: 1; stroke-dasharray: 1.06 3; }
}
@keyframes la-text-quote-row-1 {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 48% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-text-quote-row-2 {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 58% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-quote .la-text-quote__bar, .la-text-quote .la-text-quote__row-1, .la-text-quote .la-text-quote__row-2 { animation: none !important; } }
`

export function TextQuoteIcon({ size = 24, animate, className, ...props }: TextQuoteIconProps) {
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
      className={`la-text-quote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17 5H3" />
      <path className="la-text-quote__row-1" d="M21 12H8" />
      <path className="la-text-quote__row-2" d="M21 19H8" />
      <path className="la-text-quote__bar" pathLength={1} d="M3 12v7" />
    </svg>
  )
}

export default TextQuoteIcon
