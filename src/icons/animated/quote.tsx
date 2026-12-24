import { type SVGProps, useId } from 'react'

export interface QuoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quoting someone: one mark turns over into an opening quote and goes up to the start, the other goes down to the end, and three lines
// of text are typed in between; the words run out and the marks come back and open up.
const css = `
.la-quote .la-quote__open, .la-quote .la-quote__hole-open { transform-box: view-box; transform-origin: 6.5px 12px; }
.la-quote .la-quote__close, .la-quote .la-quote__hole-close { transform-box: view-box; transform-origin: 17.5px 12px; }
.la-quote .la-quote__fx-ink, .la-quote .la-quote__fx-line-1, .la-quote .la-quote__fx-line-2, .la-quote .la-quote__fx-line-3 { opacity: 0; }
.la-quote:hover .la-quote__open, .la-quote.la-on .la-quote__open { animation: la-quote-open 1.1s both; }
.la-quote:hover .la-quote__close, .la-quote.la-on .la-quote__close { animation: la-quote-close 1.1s both; }
.la-quote:hover .la-quote__fx-ink, .la-quote.la-on .la-quote__fx-ink { animation: la-quote-fx-ink 1.1s both; }
.la-quote:hover .la-quote__hole-open, .la-quote.la-on .la-quote__hole-open { animation: la-quote-hole-open 1.1s both; }
.la-quote:hover .la-quote__hole-close, .la-quote.la-on .la-quote__hole-close { animation: la-quote-hole-open 1.1s both; }
.la-quote:hover .la-quote__fx-line-1, .la-quote.la-on .la-quote__fx-line-1 { animation: la-quote-fx-line-1 1.1s both; }
.la-quote:hover .la-quote__fx-line-2, .la-quote.la-on .la-quote__fx-line-2 { animation: la-quote-fx-line-2 1.1s both; }
.la-quote:hover .la-quote__fx-line-3, .la-quote.la-on .la-quote__fx-line-3 { animation: la-quote-fx-line-3 1.1s both; }
@keyframes la-quote-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  9.09% { transform: translate(.3px, -.8px) rotate(22deg) scale(.62); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  26.36%, 66.36% { transform: translate(-2.3px, -5.8px) rotate(180deg) scale(.44); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  81.82% { transform: translate(.3px, -.8px) rotate(338deg) scale(.62); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  97.27% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-quote-close {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24.55%, 66.36% { transform: translate(2.3px, 5.8px) rotate(0deg) scale(.44); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-quote-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99.09%, 100% { opacity: 0; }
}
@keyframes la-quote-hole-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45%, 71.82% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-quote-fx-line-1 {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  34.55%, 53.64% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  64.55% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  64.64%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.97; }
}
@keyframes la-quote-fx-line-2 {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.91% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  42.73%, 56.36% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  67.27% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  67.36%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.97; }
}
@keyframes la-quote-fx-line-3 {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  39.09% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, .1, .4, 1); }
  50.91%, 59.09% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  70% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  70.09%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-quote .la-quote__open, .la-quote .la-quote__close, .la-quote .la-quote__fx-ink, .la-quote .la-quote__hole-open, .la-quote .la-quote__hole-close, .la-quote .la-quote__fx-line-1, .la-quote .la-quote__fx-line-2, .la-quote .la-quote__fx-line-3 { animation: none !important; } }
`

export function QuoteIcon({ size = 24, animate, className, ...props }: QuoteIconProps) {
  const id = `la-quote-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-ink-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-quote__hole-open" fill="#000" stroke="none" d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        </mask>
        <mask id={`${id}-ink-close`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-quote__hole-close" fill="#000" stroke="none" d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        </mask>
      </defs>
      <g className="la-quote__open">
        <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        <g mask={`url(#${id}-ink-open)`}>
          <path className="la-quote__fx-ink" fill="currentColor" stroke="none" d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        </g>
      </g>
      <g className="la-quote__close">
        <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        <g mask={`url(#${id}-ink-close)`}>
          <path className="la-quote__fx-ink" fill="currentColor" stroke="none" d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
        </g>
      </g>
      <path className="la-quote__fx-line-1" pathLength={1} d="M9.5 6H21" />
      <path className="la-quote__fx-line-2" pathLength={1} d="M3 12.2h18" />
      <path className="la-quote__fx-line-3" pathLength={1} d="M3 18.2h11.5" />
    </svg>
  )
}

export default QuoteIcon
