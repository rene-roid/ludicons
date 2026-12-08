import type { SVGProps } from 'react'

export interface CalculatorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doing a sum: three keys are tapped one after another, then the tall equals key is punched; the readout clears
// into its right edge and the answer is typed back in from the right, digit by digit, like a real calculator.
const css = `
.la-calculator__tap-1, .la-calculator__tap-2, .la-calculator__tap-3, .la-calculator__equals { transform-box: fill-box; transform-origin: center; }
.la-calculator:hover .la-calculator__tap-1, .la-calculator.la-on .la-calculator__tap-1 { animation: la-calculator-tap .2s .04s both; }
.la-calculator:hover .la-calculator__tap-2, .la-calculator.la-on .la-calculator__tap-2 { animation: la-calculator-tap .2s .18s both; }
.la-calculator:hover .la-calculator__tap-3, .la-calculator.la-on .la-calculator__tap-3 { animation: la-calculator-tap .2s .32s both; }
.la-calculator:hover .la-calculator__equals, .la-calculator.la-on .la-calculator__equals { animation: la-calculator-punch 1.1s both; }
.la-calculator:hover .la-calculator__display, .la-calculator.la-on .la-calculator__display { animation: la-calculator-clear 1.1s both; }
@keyframes la-calculator-tap {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  35% { transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-calculator-punch {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .3); }
  44% { transform: scale(1, 1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 56% { transform: scale(.8, .5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-calculator-clear {
  0%, 49% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(4, start); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calculator .la-calculator__tap-1, .la-calculator .la-calculator__tap-2, .la-calculator .la-calculator__tap-3, .la-calculator .la-calculator__equals, .la-calculator .la-calculator__display { animation: none !important; } }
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
    </svg>
  )
}

export default CalculatorIcon
