import { type SVGProps, useId } from 'react'

export interface TextQuoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open quote: the two quoted lines are drawn back to the bar, a big quotation mark grows in their place and is held,
// and then the words run out from the bar again and wipe the mark away in front of them. The mark is a __fx- prop.
const css = `
.la-text-quote .la-text-quote__fx-mark { opacity: 0; transform-box: view-box; transform-origin: 13.5px 15.5px; }
.la-text-quote:hover .la-text-quote__row-1, .la-text-quote.la-on .la-text-quote__row-1 { animation: la-text-quote-row-1 1.05s both; }
.la-text-quote:hover .la-text-quote__row-2, .la-text-quote.la-on .la-text-quote__row-2 { animation: la-text-quote-row-2 1.05s both; }
.la-text-quote:hover .la-text-quote__fx-mark, .la-text-quote.la-on .la-text-quote__fx-mark { animation: la-text-quote-mark 1.05s both; }
.la-text-quote:hover .la-text-quote__wipe, .la-text-quote.la-on .la-text-quote__wipe { animation: la-text-quote-wipe 1.05s both; }
@keyframes la-text-quote-row-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-text-quote-row-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-text-quote-mark {
  0%, 20% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  20.1% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-text-quote-wipe {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { transform: translateX(17px); animation-timing-function: steps(1, end); }
  82.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-quote .la-text-quote__row-1, .la-text-quote .la-text-quote__row-2, .la-text-quote .la-text-quote__fx-mark, .la-text-quote .la-text-quote__wipe { animation: none !important; } }
`

export function TextQuoteIcon({ size = 24, animate, className, ...props }: TextQuoteIconProps) {
  const id = `la-text-quote-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={id}>
          <path className="la-text-quote__wipe" d="M6.5 9h17v12h-17z" />
        </clipPath>
      </defs>
      <path d="M17 5H3" />
      <path className="la-text-quote__row-1" pathLength={1} d="M21 12H8" />
      <path className="la-text-quote__row-2" pathLength={1} d="M21 19H8" />
      <path d="M3 12v7" />
      <g clipPath={`url(#${id})`}>
        <path className="la-text-quote__fx-mark" fill="currentColor" d="M12 12c-2 .6-3 2.2-3 5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M18.5 12c-2 .6-3 2.2-3 5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0" />
      </g>
    </svg>
  )
}

export default TextQuoteIcon
