import type { SVGProps } from 'react'

export interface CakeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Make a wish: the three flames lean over in a breath from the left and go out one after another, a curl of
// smoke rising off each wick; then, like trick candles, they pop back alight in the same order.
const css = `
.la-cake__flame-1, .la-cake__flame-2, .la-cake__flame-3 { transform-box: fill-box; transform-origin: center; }
.la-cake__fx-smoke-1, .la-cake__fx-smoke-2, .la-cake__fx-smoke-3 { opacity: 0; }
.la-cake:hover .la-cake__flame-1, .la-cake.la-on .la-cake__flame-1 { animation: la-cake-blow 1s both; }
.la-cake:hover .la-cake__flame-2, .la-cake.la-on .la-cake__flame-2 { animation: la-cake-blow 1s .07s both; }
.la-cake:hover .la-cake__flame-3, .la-cake.la-on .la-cake__flame-3 { animation: la-cake-blow 1s .14s both; }
.la-cake:hover .la-cake__fx-smoke-1, .la-cake.la-on .la-cake__fx-smoke-1 { animation: la-cake-smoke .55s .23s ease-out both; }
.la-cake:hover .la-cake__fx-smoke-2, .la-cake.la-on .la-cake__fx-smoke-2 { animation: la-cake-smoke .55s .3s ease-out both; }
.la-cake:hover .la-cake__fx-smoke-3, .la-cake.la-on .la-cake__fx-smoke-3 { animation: la-cake-smoke .55s .37s ease-out both; }
@keyframes la-cake-blow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translate(.7px, .2px); animation-timing-function: ease-in-out; }
  18% { transform: translate(.4px, .1px); animation-timing-function: ease-in; }
  24% { transform: translate(1.6px, .3px); animation-timing-function: ease-in; }
  27% { transform: translate(1.8px, .3px) scale(0); }
  27.1%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-cake-smoke {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  10% { opacity: 1; }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(.4px, -.8px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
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
      {/* smoke curling up off the snuffed wicks: only exists once a flame is out */}
      <path className="la-cake__fx-smoke-1" pathLength={1} strokeWidth={1.5} d="M7 6.1c-1.3-1.1 1.3-2 .5-3.8" />
      <path className="la-cake__fx-smoke-2" pathLength={1} strokeWidth={1.5} d="M12 6.1c-1.3-1.1 1.3-2 .5-3.8" />
      <path className="la-cake__fx-smoke-3" pathLength={1} strokeWidth={1.5} d="M17 6.1c-1.3-1.1 1.3-2 .5-3.8" />
    </svg>
  )
}

export default CakeIcon
