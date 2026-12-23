import { useId, type SVGProps } from 'react'

export interface WineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pouring a glass: the last sip goes down, a stream of wine runs in and fills the bowl solid, the wine is swirled up one
// side of the glass and up the other, and comes to rest at its line before the colour drains out of it.
const css = `
.la-wine .la-wine__fx-wine, .la-wine .la-wine__fx-stream { opacity: 0; }
.la-wine .la-wine__fx-wine { transform-box: view-box; transform-origin: 0 0; }
.la-wine:hover .la-wine__line, .la-wine.la-on .la-wine__line { animation: la-wine-line 1.2s both; }
.la-wine:hover .la-wine__fx-stream, .la-wine.la-on .la-wine__fx-stream { animation: la-wine-fx-stream 1.2s both; }
.la-wine:hover .la-wine__fx-wine, .la-wine.la-on .la-wine__fx-wine { animation: la-wine-fx-wine 1.2s both; }
@keyframes la-wine-line {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-wine-fx-stream {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  50.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-wine-fx-wine {
  0% { opacity: 0; transform: translate(12px, 16px); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: translate(12px, 15.5px); animation-timing-function: cubic-bezier(.2, .5, .6, 1); }
  50% { opacity: 1; transform: translate(12px, 7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59% { opacity: 1; transform: translate(12px, 7.6px) rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71% { opacity: 1; transform: translate(12px, 8.6px) rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { opacity: 1; transform: translate(12px, 10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94% { opacity: 1; transform: translate(12px, 15.6px); animation-timing-function: steps(1, end); }
  94.1% { opacity: 0; transform: translate(12px, 15.6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 15.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-wine .la-wine__line, .la-wine .la-wine__fx-stream, .la-wine .la-wine__fx-wine { animation: none !important; } }
`

export function WineIcon({ size = 24, animate, className, ...props }: WineIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-wine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`wine-bowl-${id}`}>
          <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#wine-bowl-${id})`}>
        <path className="la-wine__line" d="M7 10h10" />
        <path className="la-wine__fx-wine" fill="currentColor" stroke="none" d="M-12 0h24v16h-24z" />
      </g>
      <path className="la-wine__fx-stream" pathLength={1} strokeWidth={2.4} d="M12 1.3v12.7" />
      <path d="M8 22h8" />
      <path d="M12 15v7" />
      <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
    </svg>
  )
}

export default WineIcon
