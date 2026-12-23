import type { SVGProps } from 'react'

export interface QuoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quoting someone: one mark turns over into an opening quote and flies up to the start, the other goes down to the
// end, and three lines of text are typed in between; the words run out and the marks come back together.
const css = `
.la-quote .la-quote__open { transform-box: view-box; transform-origin: 6.5px 12px; }
.la-quote .la-quote__close { transform-box: view-box; transform-origin: 17.5px 12px; }
.la-quote .la-quote__fx-ink-1, .la-quote .la-quote__fx-ink-2, .la-quote .la-quote__fx-line-1, .la-quote .la-quote__fx-line-2, .la-quote .la-quote__fx-line-3 { opacity: 0; }
.la-quote:hover .la-quote__open, .la-quote.la-on .la-quote__open { animation: la-quote-open 1.25s both; }
.la-quote:hover .la-quote__close, .la-quote.la-on .la-quote__close { animation: la-quote-close 1.25s both; }
.la-quote:hover .la-quote__fx-ink-1, .la-quote.la-on .la-quote__fx-ink-1 { animation: la-quote-ink 1.25s steps(1, end) both; }
.la-quote:hover .la-quote__fx-ink-2, .la-quote.la-on .la-quote__fx-ink-2 { animation: la-quote-ink 1.25s steps(1, end) both; }
.la-quote:hover .la-quote__fx-line-1, .la-quote.la-on .la-quote__fx-line-1 { animation: la-quote-l1 1.25s both; }
.la-quote:hover .la-quote__fx-line-2, .la-quote.la-on .la-quote__fx-line-2 { animation: la-quote-l2 1.25s both; }
.la-quote:hover .la-quote__fx-line-3, .la-quote.la-on .la-quote__fx-line-3 { animation: la-quote-l3 1.25s both; }
@keyframes la-quote-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  8% { transform: translate(0px, -1px) rotate(20deg) scale(.62); animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  22.4% { transform: translate(-2.3px, -5.8px) rotate(180deg) scale(.44); }
  72% { transform: translate(-2.3px, -5.8px) rotate(180deg) scale(.44); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  84.8% { transform: translate(0px, -1px) rotate(340deg) scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.8% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  92.88% { transform: none; }
  100% { transform: none; }
}
@keyframes la-quote-close {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  22.4% { transform: translate(2.3px, 5.8px) scale(.44); }
  72% { transform: translate(2.3px, 5.8px) scale(.44); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  92.8% { transform: none; }
  100% { transform: none; }
}
@keyframes la-quote-ink {
  0% { opacity: 0; }
  4.8% { opacity: 1; }
  86.4% { opacity: 0; }
}
@keyframes la-quote-l1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  20.72% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  20.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.3, .2, .5, 1); }
  30.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  62.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  70.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  70.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@keyframes la-quote-l2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  30.32% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  30.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.3, .2, .5, 1); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  64.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  72.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  72.88% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@keyframes la-quote-l3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  39.92% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.3, .2, .5, 1); }
  49.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  67.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  75.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  75.28% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-quote .la-quote__open, .la-quote .la-quote__close, .la-quote .la-quote__fx-ink-1, .la-quote .la-quote__fx-ink-2, .la-quote .la-quote__fx-line-1, .la-quote .la-quote__fx-line-2, .la-quote .la-quote__fx-line-3 { animation: none !important; } }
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
      <g className="la-quote__close">
        <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        <path className="la-quote__fx-ink-1" fill="currentColor" d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      </g>
      <g className="la-quote__open">
        <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        <path className="la-quote__fx-ink-2" fill="currentColor" d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      </g>
      <path className="la-quote__fx-line-1" pathLength={1} d="M9.5 6H21" />
      <path className="la-quote__fx-line-2" pathLength={1} d="M3 12.2h18" />
      <path className="la-quote__fx-line-3" pathLength={1} d="M3 18.2h11.5" />
    </svg>
  )
}

export default QuoteIcon
