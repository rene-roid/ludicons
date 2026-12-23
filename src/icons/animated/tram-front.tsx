import type { SVGProps } from 'react'

export interface TramFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next stop: the tram runs off down its rails into the distance, the rails stretching out behind it to the
// vanishing point, then comes rolling back up the line and pulls in at full size.
const css = `
.la-tram-front__tram { transform-box: view-box; transform-origin: 12px 13px; }
.la-tram-front__fx-rail { opacity: 0; }
.la-tram-front:hover .la-tram-front__tram, .la-tram-front.la-on .la-tram-front__tram { animation: la-tram-front-run 1.2s both; }
.la-tram-front:hover .la-tram-front__fx-rail, .la-tram-front.la-on .la-tram-front__fx-rail { animation: la-tram-front-rail 1.2s both; }
@keyframes la-tram-front-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 42% { transform: scale(.32); animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-tram-front-rail {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  34%, 42% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, start); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-tram-front .la-tram-front__tram, .la-tram-front .la-tram-front__fx-rail { animation: none !important; } }
`

export function TramFrontIcon({ size = 24, animate, className, ...props }: TramFrontIconProps) {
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
      className={`la-tram-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m8 19-2 3" />
      <path d="m18 22-2-3" />
      {/* the rails running on towards the vanishing point: only uncovered while the tram is away */}
      <path className="la-tram-front__fx-rail" pathLength={1} d="m8 19 4-6" />
      <path className="la-tram-front__fx-rail" pathLength={1} d="m16 19-4-6" />
      <g className="la-tram-front__tram">
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <path d="M12 3v8" />
        <path d="M8 15h.01" />
        <path d="M16 15h.01" />
      </g>
    </svg>
  )
}

export default TramFrontIcon
