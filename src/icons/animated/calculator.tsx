import type { SVGProps } from 'react'

export interface CalculatorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doing a sum: the readout is cleared, then three keys are pressed one after another, each lighting up fat under the
// finger and putting a digit on the readout from the right; the tall equals key is punched, the calculator is knocked down
// by it, and the long answer runs out across the readout.
const css = `
.la-calculator .la-calculator__tap-1 { transform-box: fill-box; transform-origin: center; }
.la-calculator .la-calculator__tap-2 { transform-box: fill-box; transform-origin: center; }
.la-calculator .la-calculator__tap-3 { transform-box: fill-box; transform-origin: center; }
.la-calculator .la-calculator__equals { transform-box: fill-box; transform-origin: center; }
.la-calculator:hover .la-calculator__tap-1, .la-calculator.la-on .la-calculator__tap-1 { animation: la-calculator-tap .26s .2s both; }
.la-calculator:hover .la-calculator__tap-2, .la-calculator.la-on .la-calculator__tap-2 { animation: la-calculator-tap .26s .36s both; }
.la-calculator:hover .la-calculator__tap-3, .la-calculator.la-on .la-calculator__tap-3 { animation: la-calculator-tap .26s .52s both; }
.la-calculator:hover .la-calculator__equals, .la-calculator.la-on .la-calculator__equals { animation: la-calculator-punch 1.1s both; }
.la-calculator:hover .la-calculator__body, .la-calculator.la-on .la-calculator__body { animation: la-calculator-knock 1.1s both; }
.la-calculator:hover .la-calculator__display, .la-calculator.la-on .la-calculator__display { animation: la-calculator-display 1.1s both; }
@keyframes la-calculator-tap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 62% { transform: scale(1.8); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-calculator-punch {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71%, 79% { transform: scale(1.6, 1.15); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-calculator-knock {
  0%, 68% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 77% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-calculator-display {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: steps(1, end); }
  36% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.62; animation-timing-function: steps(1, end); }
  51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.44; animation-timing-function: steps(1, end); }
  71% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.44; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calculator .la-calculator__tap-1, .la-calculator .la-calculator__tap-2, .la-calculator .la-calculator__tap-3, .la-calculator .la-calculator__equals, .la-calculator .la-calculator__body, .la-calculator .la-calculator__display { animation: none !important; } }
`

export function CalculatorIcon({ size = 24, animate, className, ...props }: CalculatorIconProps) {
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
      className={`la-calculator${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calculator__body">
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <line className="la-calculator__display" pathLength={1} x1="8" x2="16" y1="6" y2="6" />
        <line className="la-calculator__equals" x1="16" x2="16" y1="14" y2="18" />
        <path d="M16 10h.01" />
        <path className="la-calculator__tap-2" d="M12 10h.01" />
        <path d="M8 10h.01" />
        <path d="M12 14h.01" />
        <path className="la-calculator__tap-1" d="M8 14h.01" />
        <path d="M12 18h.01" />
        <path className="la-calculator__tap-3" d="M8 18h.01" />
      </g>
    </svg>
  )
}

export default CalculatorIcon
