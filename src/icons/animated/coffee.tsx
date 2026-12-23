import { useId, type SVGProps } from 'react'

export interface CoffeeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A fresh cup: the steam clears, coffee pours in from above and fills the mug solid, steam curls up off it in
// long wisps, and then it is sipped away down to the last drop.
const css = `
.la-coffee .la-coffee__fx-stream, .la-coffee .la-coffee__fx-brew, .la-coffee .la-coffee__fx-wisps { opacity: 0; }
.la-coffee .la-coffee__fx-level { opacity: 0; }
.la-coffee:hover .la-coffee__steam, .la-coffee.la-on .la-coffee__steam { animation: la-coffee-steam 1.2s both; }
.la-coffee:hover .la-coffee__fx-stream, .la-coffee.la-on .la-coffee__fx-stream { animation: la-coffee-stream 1.2s both; }
.la-coffee:hover .la-coffee__fx-brew, .la-coffee.la-on .la-coffee__fx-brew { animation: la-coffee-brew 1.2s both; }
.la-coffee:hover .la-coffee__fx-level, .la-coffee.la-on .la-coffee__fx-level { animation: la-coffee-level 1.2s both; }
.la-coffee:hover .la-coffee__fx-wisps, .la-coffee.la-on .la-coffee__fx-wisps { animation: la-coffee-wisps 1.2s both; }
@keyframes la-coffee-steam {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  8.1% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-coffee-stream {
  0% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  8.1% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .99; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: linear; }
  36% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  46.1% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.96; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.96; }
}
@keyframes la-coffee-brew {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  98% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-coffee-level {
  0%, 16% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  46% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  97% { opacity: 1; transform: translateY(11px); }
  99.9% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(11px); }
}
@keyframes la-coffee-wisps {
  0% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: linear; }
  68% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; animation-timing-function: steps(1, end); }
  80.1% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; }
}
@media (prefers-reduced-motion: reduce) { .la-coffee .la-coffee__steam, .la-coffee .la-coffee__fx-stream, .la-coffee .la-coffee__fx-brew, .la-coffee .la-coffee__fx-level, .la-coffee .la-coffee__fx-wisps { animation: none !important; } }
`

export function CoffeeIcon({ size = 24, animate, className, ...props }: CoffeeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-coffee-clip-${uid}`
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
      className={`la-coffee${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" />
        </clipPath>
      </defs>
      <path className="la-coffee__steam" pathLength={1} d="M10 2v2" />
      <path className="la-coffee__steam" pathLength={1} d="M14 2v2" />
      <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
      <path className="la-coffee__steam" pathLength={1} d="M6 2v2" />
      {/* the pour, the coffee in the mug and the wisps that rise off it */}
      <path className="la-coffee__fx-stream" pathLength={1} strokeWidth={2.6} d="M10 1.4V19" />
      <g className="la-coffee__fx-brew" clipPath={`url(#${clipId})`}>
        <path className="la-coffee__fx-level" d="M2 11h16v12H2z" fill="currentColor" stroke="none" />
      </g>
      <path className="la-coffee__fx-wisps" pathLength={1} d="M6 5.4c-1.6-1.4 1.6-2.6 0-4" />
      <path className="la-coffee__fx-wisps" pathLength={1} d="M10 5.4c-1.6-1.4 1.6-2.6 0-4" />
      <path className="la-coffee__fx-wisps" pathLength={1} d="M14 5.4c-1.6-1.4 1.6-2.6 0-4" />
    </svg>
  )
}

export default CoffeeIcon
