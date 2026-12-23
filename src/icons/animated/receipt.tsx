import { useId, type SVGProps } from 'react'

export interface ReceiptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Printed at the till: the paper is drawn down into the printer slot, then the receipt with its dollar sign chugs back
// out line by line in four jerks and is torn off along the slot with a tilt, before it straightens up.
const css = `
.la-receipt .la-receipt__fx-slot { opacity: 0; }
.la-receipt .la-receipt__tear { transform-box: view-box; transform-origin: 12px 12px; }
.la-receipt:hover .la-receipt__paper, .la-receipt.la-on .la-receipt__paper { animation: la-receipt-feed 1.2s both; }
.la-receipt:hover .la-receipt__tear, .la-receipt.la-on .la-receipt__tear { animation: la-receipt-tear 1.2s both; }
.la-receipt:hover .la-receipt__fx-slot, .la-receipt.la-on .la-receipt__fx-slot { animation: la-receipt-slot 1.2s both; }
@keyframes la-receipt-feed {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  13%, 18% { transform: translateY(16px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24%, 29% { transform: translateY(12px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35%, 40% { transform: translateY(8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  46%, 51% { transform: translateY(4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  57%, 100% { transform: none; }
}
@keyframes la-receipt-tear {
  0%, 63% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  71%, 79% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-receipt-slot {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2%, 58% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  64% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-receipt .la-receipt__paper, .la-receipt .la-receipt__tear, .la-receipt .la-receipt__fx-slot { animation: none !important; } }
`

export function ReceiptIcon({ size = 24, animate, className, ...props }: ReceiptIconProps) {
  const id = `la-receipt-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-receipt${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <path d="M0 0h24v23H0z" />
        </clipPath>
      </defs>
      <g className="la-receipt__tear">
        <g clipPath={`url(#${id})`}>
          <g className="la-receipt__paper">
            <path d="M12 17V7" />
            <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" />
            <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
          </g>
        </g>
      </g>
      <path className="la-receipt__fx-slot" pathLength={1} d="M2 22h20" />
    </svg>
  )
}

export default ReceiptIcon
