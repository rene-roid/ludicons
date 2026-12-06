import type { SVGProps } from 'react'

export interface BoxingGloveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One-two: the glove pulls back (shrinking away and turning), snaps out in a quick jab, pulls back further and
// throws the big punch right at you: it lands bigger than at rest, impact lines burst out of the corners, and it
// eases back to guard. The line weight is kept at 2 through the scaling.
const css = `
.la-boxing-glove__glove { transform-box: view-box; transform-origin: 12px 12px; }
.la-boxing-glove__fx-tick-tl, .la-boxing-glove__fx-tick-tr, .la-boxing-glove__fx-tick-bl, .la-boxing-glove__fx-tick-br { opacity: 0; }
.la-boxing-glove:hover .la-boxing-glove__glove, .la-boxing-glove.la-on .la-boxing-glove__glove { animation: la-boxing-glove-punch 1.1s both; }
.la-boxing-glove:hover .la-boxing-glove__fx-tick-tl, .la-boxing-glove.la-on .la-boxing-glove__fx-tick-tl { animation: la-boxing-glove-tick .36s 0.470s ease-out both; }
.la-boxing-glove:hover .la-boxing-glove__fx-tick-tr, .la-boxing-glove.la-on .la-boxing-glove__fx-tick-tr { animation: la-boxing-glove-tick .36s 0.485s ease-out both; }
.la-boxing-glove:hover .la-boxing-glove__fx-tick-bl, .la-boxing-glove.la-on .la-boxing-glove__fx-tick-bl { animation: la-boxing-glove-tick .36s 0.500s ease-out both; }
.la-boxing-glove:hover .la-boxing-glove__fx-tick-br, .la-boxing-glove.la-on .la-boxing-glove__fx-tick-br { animation: la-boxing-glove-tick .36s 0.515s ease-out both; }
@keyframes la-boxing-glove-punch {
  0% { transform: none; stroke-width: 2.00px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  17.27% { transform: rotate(-12deg) scale(0.8); stroke-width: 2.50px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.55% { transform: rotate(3deg) scale(1.05); stroke-width: 1.90px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36.36% { transform: rotate(-14deg) scale(0.78); stroke-width: 2.56px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.73% { transform: rotate(4deg) scale(1.09); stroke-width: 1.83px; animation-timing-function: ease-out; }
  50.91% { transform: rotate(3deg) scale(1.08); stroke-width: 1.85px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; stroke-width: 2.00px; }
}
@keyframes la-boxing-glove-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-boxing-glove .la-boxing-glove__glove, .la-boxing-glove .la-boxing-glove__fx-tick-tl, .la-boxing-glove .la-boxing-glove__fx-tick-tr, .la-boxing-glove .la-boxing-glove__fx-tick-bl, .la-boxing-glove .la-boxing-glove__fx-tick-br { animation: none !important; } }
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
      <path className="la-boxing-glove__fx-tick-tl" pathLength={1} d="M4.2 4.2 1.6 1.6" />
      <path className="la-boxing-glove__fx-tick-tr" pathLength={1} d="M19.8 4.2l2.6-2.6" />
      <path className="la-boxing-glove__fx-tick-bl" pathLength={1} d="M5 19.2l-2.8 2.6" />
      <path className="la-boxing-glove__fx-tick-br" pathLength={1} d="M21.2 21.2l1.6 1.6" />
    </svg>
  )
}

export default BoxingGloveIcon
