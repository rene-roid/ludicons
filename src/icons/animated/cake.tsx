import type { SVGProps } from 'react'

export interface CakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Make a wish: the three candle flames flare up tall, then one breath from the left bends them flat and snuffs them out,
// one after another; smoke curls up off the wicks, and like trick candles they flare back alight in the same order.
const css = `
.la-cake .la-cake__flame-1 { transform-box: view-box; transform-origin: 7px 5px; }
.la-cake .la-cake__flame-2 { transform-box: view-box; transform-origin: 12px 5px; }
.la-cake .la-cake__flame-3 { transform-box: view-box; transform-origin: 17px 5px; }
.la-cake .la-cake__fx-smoke-1 { opacity: 0; }
.la-cake .la-cake__fx-smoke-2 { opacity: 0; }
.la-cake .la-cake__fx-smoke-3 { opacity: 0; }
.la-cake:hover .la-cake__flame-1, .la-cake.la-on .la-cake__flame-1 { animation: la-cake-blow 1.1s both; }
.la-cake:hover .la-cake__flame-2, .la-cake.la-on .la-cake__flame-2 { animation: la-cake-blow 1.1s .07s both; }
.la-cake:hover .la-cake__flame-3, .la-cake.la-on .la-cake__flame-3 { animation: la-cake-blow 1.1s .14s both; }
.la-cake:hover .la-cake__fx-smoke-1, .la-cake.la-on .la-cake__fx-smoke-1 { animation: la-cake-smoke 1.1s both; }
.la-cake:hover .la-cake__fx-smoke-2, .la-cake.la-on .la-cake__fx-smoke-2 { animation: la-cake-smoke 1.1s .07s both; }
.la-cake:hover .la-cake__fx-smoke-3, .la-cake.la-on .la-cake__fx-smoke-3 { animation: la-cake-smoke 1.1s .14s both; }
@keyframes la-cake-blow {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: scale(1.35, 2); animation-timing-function: ease-in-out; }
  20% { transform: scale(1.2, 1.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 32% { transform: rotate(62deg) scale(1.2, 1.75); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: rotate(74deg) scale(0); animation-timing-function: steps(1, end); }
  38%, 66% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 80% { transform: scale(1.35, 2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-cake-smoke {
  0%, 37% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: ease-out; }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.85; animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-cake .la-cake__flame-1, .la-cake .la-cake__flame-2, .la-cake .la-cake__flame-3, .la-cake .la-cake__fx-smoke-1, .la-cake .la-cake__fx-smoke-2, .la-cake .la-cake__fx-smoke-3 { animation: none !important; } }
`

export function CakeIcon({ size = 24, animate, className, ...props }: CakeIconProps) {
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
      className={`la-cake${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v3" />
      <path d="M12 8v3" />
      <path d="M17 8v3" />
      <path className="la-cake__flame-1" d="M7 4h.01" />
      <path className="la-cake__flame-2" d="M12 4h.01" />
      <path className="la-cake__flame-3" d="M17 4h.01" />
      {/* smoke curling up off the snuffed wicks: only exists while a flame is out */}
      <path className="la-cake__fx-smoke-1" pathLength={1} d="M7 5.6c-1.8-1.6 1.8-2.6.2-4.3" />
      <path className="la-cake__fx-smoke-2" pathLength={1} d="M12 5.6c-1.8-1.6 1.8-2.6.2-4.3" />
      <path className="la-cake__fx-smoke-3" pathLength={1} d="M17 5.6c-1.8-1.6 1.8-2.6.2-4.3" />
    </svg>
  )
}

export default CakeIcon
