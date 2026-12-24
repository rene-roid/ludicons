import { useId, type SVGProps } from 'react'

export interface PaintbrushVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One fat brushstroke: the brush is cocked over to one side and swept across in an arc, leaving a thick curve
// of paint in its wake; it holds a beat, and as the brush comes back the paint runs dry from where it began, as
// with paintbrush. A mask riding with the brush keeps the paint clear of its bristles.
const css = `
.la-paintbrush-vertical .la-paintbrush-vertical__brush, .la-paintbrush-vertical .la-paintbrush-vertical__over { transform-box: view-box; transform-origin: 12px 7px; }
.la-paintbrush-vertical .la-paintbrush-vertical__fx-paint { opacity: 0; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__brush, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__brush { animation: la-paintbrush-vertical-brush 1.15s both; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__over, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__over { animation: la-paintbrush-vertical-over 1.15s both; }
.la-paintbrush-vertical:hover .la-paintbrush-vertical__fx-paint, .la-paintbrush-vertical.la-on .la-paintbrush-vertical__fx-paint { animation: la-paintbrush-vertical-paint 1.15s both; }
@keyframes la-paintbrush-vertical-brush {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translate(-6.3px, 1.6px) rotate(-15deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  23.9% { transform: translate(-5.76px, 1.17px) rotate(-13.7deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  27.8% { transform: translate(-4.33px, 0.09px) rotate(-10.3deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  31.6% { transform: translate(-2.31px, -1.08px) rotate(-5.5deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  35.5% { transform: translate(0px, -1.6px) rotate(0deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  39.4% { transform: translate(2.31px, -1.08px) rotate(5.5deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  43.3% { transform: translate(4.33px, 0.09px) rotate(10.3deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  47.1% { transform: translate(5.76px, 1.17px) rotate(13.7deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: linear; }
  51%, 60% { transform: translate(6.3px, 1.6px) rotate(15deg) scale(0.72); stroke-width: 2.78px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-paintbrush-vertical-over {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translate(-6.3px, 1.6px) rotate(-15deg) scale(0.72); animation-timing-function: linear; }
  23.9% { transform: translate(-5.76px, 1.17px) rotate(-13.7deg) scale(0.72); animation-timing-function: linear; }
  27.8% { transform: translate(-4.33px, 0.09px) rotate(-10.3deg) scale(0.72); animation-timing-function: linear; }
  31.6% { transform: translate(-2.31px, -1.08px) rotate(-5.5deg) scale(0.72); animation-timing-function: linear; }
  35.5% { transform: translate(0px, -1.6px) rotate(0deg) scale(0.72); animation-timing-function: linear; }
  39.4% { transform: translate(2.31px, -1.08px) rotate(5.5deg) scale(0.72); animation-timing-function: linear; }
  43.3% { transform: translate(4.33px, 0.09px) rotate(10.3deg) scale(0.72); animation-timing-function: linear; }
  47.1% { transform: translate(5.76px, 1.17px) rotate(13.7deg) scale(0.72); animation-timing-function: linear; }
  51%, 60% { transform: translate(6.3px, 1.6px) rotate(15deg) scale(0.72); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-paintbrush-vertical-paint {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.03; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-paintbrush-vertical .la-paintbrush-vertical__brush, .la-paintbrush-vertical .la-paintbrush-vertical__over, .la-paintbrush-vertical .la-paintbrush-vertical__fx-paint { animation: none !important; } }
`

export function PaintbrushVerticalIcon({ size = 24, animate, className, ...props }: PaintbrushVerticalIconProps) {
  const id = `la-paintbrush-vertical-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-paintbrush-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <path className="la-paintbrush-vertical__over" d="M6 12V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v9l1 1v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-1z" fill="#000" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-paintbrush-vertical__fx-paint" pathLength={1} strokeWidth={5.4} d="M4.2 9.5C8.7 4.4 15.3 4.4 18.3 8.6" />
      </g>
      <g className="la-paintbrush-vertical__brush">
        <path d="M10 2v2" />
        <path d="M14 2v4" />
        <path d="M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z" />
        <path d="M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1" />
      </g>
    </svg>
  )
}

export default PaintbrushVerticalIcon
