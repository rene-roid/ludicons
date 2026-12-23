import { useId, type SVGProps } from 'react'

export interface ReceiptTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Itemised at the till: the paper is drawn down into the printer slot and comes back out in jerks, each line of text
// typed across just above the slot before the next feed; then it is torn off along the slot with a tilt.
const css = `
.la-receipt-text .la-receipt-text__fx-slot { opacity: 0; }
.la-receipt-text .la-receipt-text__tear { transform-box: view-box; transform-origin: 12px 12px; }
.la-receipt-text:hover .la-receipt-text__paper, .la-receipt-text.la-on .la-receipt-text__paper { animation: la-receipt-text-feed 1.3s both; }
.la-receipt-text:hover .la-receipt-text__tear, .la-receipt-text.la-on .la-receipt-text__tear { animation: la-receipt-text-tear 1.3s both; }
.la-receipt-text:hover .la-receipt-text__fx-slot, .la-receipt-text.la-on .la-receipt-text__fx-slot { animation: la-receipt-text-slot 1.3s both; }
.la-receipt-text:hover .la-receipt-text__l1, .la-receipt-text.la-on .la-receipt-text__l1 { animation: la-receipt-text-type-1 1.3s both; }
.la-receipt-text:hover .la-receipt-text__l2, .la-receipt-text.la-on .la-receipt-text__l2 { animation: la-receipt-text-type-2 1.3s both; }
.la-receipt-text:hover .la-receipt-text__l3, .la-receipt-text.la-on .la-receipt-text__l3 { animation: la-receipt-text-type-3 1.3s both; }
@keyframes la-receipt-text-feed {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  12%, 16% { transform: translateY(16px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 32% { transform: translateY(8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  37%, 47% { transform: translateY(4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-receipt-text-tear {
  0%, 63% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  71%, 79% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-receipt-text-slot {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2%, 58% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  64% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; }
}
@keyframes la-receipt-text-type-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; animation-timing-function: linear; }
  31%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-receipt-text-type-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  37% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; animation-timing-function: linear; }
  46%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-receipt-text-type-3 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  49% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; animation-timing-function: linear; }
  57%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-receipt-text .la-receipt-text__paper, .la-receipt-text .la-receipt-text__tear, .la-receipt-text .la-receipt-text__fx-slot, .la-receipt-text .la-receipt-text__l1, .la-receipt-text .la-receipt-text__l2, .la-receipt-text .la-receipt-text__l3 { animation: none !important; } }
`

export function ReceiptTextIcon({ size = 24, animate, className, ...props }: ReceiptTextIconProps) {
  const id = `la-receipt-text-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-receipt-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M0 0h24v23H0z" />
        </clipPath>
      </defs>
      <g className="la-receipt-text__tear">
        <g clipPath={`url(#${id})`}>
          <g className="la-receipt-text__paper">
            <path className="la-receipt-text__l1" pathLength={1} d="M14 8H8" />
            <path className="la-receipt-text__l2" pathLength={1} d="M16 12H8" />
            <path className="la-receipt-text__l3" pathLength={1} d="M13 16H8" />
            <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
          </g>
        </g>
      </g>
      <path className="la-receipt-text__fx-slot" pathLength={1} d="M2 22h20" />
    </svg>
  )
}

export default ReceiptTextIcon
