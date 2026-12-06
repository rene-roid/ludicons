import type { SVGProps } from 'react'

export interface BoxingGloveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Haymaker: the glove draws back for one big punch (shrinking away and turning), holds it coiled a beat, then
// throws it right at you: it lands bigger than at rest, and it eases back to guard.
// The line weight is kept at 2 through the scaling.
const css = `
.la-boxing-glove__glove { transform-box: view-box; transform-origin: 12px 12px; }
.la-boxing-glove:hover .la-boxing-glove__glove, .la-boxing-glove.la-on .la-boxing-glove__glove { animation: la-boxing-glove-punch 1s both; }
@keyframes la-boxing-glove-punch {
  0% { transform: none; stroke-width: 2.00px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  30% { transform: rotate(-14deg) scale(0.78); stroke-width: 2.56px; animation-timing-function: ease-in-out; }
  36% { transform: rotate(-15deg) scale(0.77); stroke-width: 2.60px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: rotate(4deg) scale(1.06); stroke-width: 1.89px; animation-timing-function: ease-out; }
  52% { transform: rotate(3deg) scale(1.05); stroke-width: 1.90px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; stroke-width: 2.00px; }
}
@media (prefers-reduced-motion: reduce) { .la-boxing-glove .la-boxing-glove__glove { animation: none !important; } }
`

export function BoxingGloveIcon({ size = 24, animate, className, ...props }: BoxingGloveIconProps) {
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
      className={`la-boxing-glove${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-boxing-glove__glove">
        <path d="M12 17h3" />
        <path d="M5 7a2 2 0 0 0-2 2v2.5a5.5 5.5 0 0 0 4.1 5.32c.501.132.9.554.9 1.072V20a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2a1 1 0 0 1 .293-.707C20.293 16.293 21 14 21 12V7a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5z" />
        <path d="M7 7v4" />
      </g>
      {/* impact lines burst out of the corners when the big punch lands */}
    </svg>
  )
}

export default BoxingGloveIcon
