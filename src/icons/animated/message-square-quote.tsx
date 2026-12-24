import type { SVGProps } from 'react'

export interface MessageSquareQuoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quote, unquote: the marks turn over together and fly up to open the quotation, somebody's words are written, and a second pair snaps
// in at the end to close it; then the words run out and the marks come back.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-quote .la-message-square-quote__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-quote .la-message-square-quote__open { transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-quote .la-message-square-quote__fx-close { opacity: 0; transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-quote .la-message-square-quote__fx-l1, .la-message-square-quote .la-message-square-quote__fx-l2 { opacity: 0; }
.la-message-square-quote:hover .la-message-square-quote__bubble, .la-message-square-quote.la-on .la-message-square-quote__bubble { animation: la-message-square-quote-bubble 1.25s both; }
.la-message-square-quote:hover .la-message-square-quote__open, .la-message-square-quote.la-on .la-message-square-quote__open { animation: la-message-square-quote-open 1.25s both; }
.la-message-square-quote:hover .la-message-square-quote__fx-close, .la-message-square-quote.la-on .la-message-square-quote__fx-close { animation: la-message-square-quote-close 1.25s both; }
.la-message-square-quote:hover .la-message-square-quote__fx-l1, .la-message-square-quote.la-on .la-message-square-quote__fx-l1 { animation: la-message-square-quote-l1 1.25s both; }
.la-message-square-quote:hover .la-message-square-quote__fx-l2, .la-message-square-quote.la-on .la-message-square-quote__fx-l2 { animation: la-message-square-quote-l2 1.25s both; }
@keyframes la-message-square-quote-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-square-quote-open {
  0%, 8.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4%, 76.8% { transform: translate(-4.2px, -3.1px) rotate(-180deg) scale(.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8%, 100% { transform: none; }
}
@keyframes la-message-square-quote-close {
  0% { opacity: 0; transform: translate(4.2px, 3.1px) scale(.3); animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; transform: translate(4.2px, 3.1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4%, 70.4% { opacity: 1; transform: translate(4.2px, 3.1px) scale(.68); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { opacity: 1; transform: translate(4.2px, 3.1px) scale(.3); animation-timing-function: steps(1, end); }
  76.88%, 100% { opacity: 0; transform: translate(4.2px, 3.1px) scale(.3); }
}
@keyframes la-message-square-quote-l1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4%, 72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: steps(1, end); }
  78.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; }
}
@keyframes la-message-square-quote-l2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8%, 67.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; animation-timing-function: steps(1, end); }
  73.68%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.75; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-quote .la-message-square-quote__bubble, .la-message-square-quote .la-message-square-quote__open, .la-message-square-quote .la-message-square-quote__fx-close, .la-message-square-quote .la-message-square-quote__fx-l1, .la-message-square-quote .la-message-square-quote__fx-l2 { animation: none !important; } }
`

export function MessageSquareQuoteIcon({ size = 24, animate, className, ...props }: MessageSquareQuoteIconProps) {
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
      className={`la-message-square-quote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-quote__bubble">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <g className="la-message-square-quote__open">
          <path d="M14 14a2 2 0 0 0 2-2V8h-2" />
          <path d="M8 14a2 2 0 0 0 2-2V8H8" />
        </g>
        <path className="la-message-square-quote__fx-close" d="M14 14a2 2 0 0 0 2-2V8h-2M8 14a2 2 0 0 0 2-2V8H8" />
        <path className="la-message-square-quote__fx-l1" pathLength={1} d="M13.4 7.9h4.4" />
        <path className="la-message-square-quote__fx-l2" pathLength={1} d="M6.2 14.1h4.4" />
      </g>
    </svg>
  )
}

export default MessageSquareQuoteIcon
