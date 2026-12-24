import type { SVGProps } from 'react'

export interface GlobeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The world turns: the globe tips onto its axis and spins, its curved lines coming up over one edge, sweeping across the front
// and going round the other, and brakes upright. Each line is half of an ellipse whose width follows the turn.
const css = `
.la-globe .la-globe__fx-turn { opacity: 0; }
.la-globe .la-globe__fx-turn { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe:hover .la-globe__grid, .la-globe.la-on .la-globe__grid { animation: la-globe-grid 0.95s both; }
.la-globe:hover .la-globe__fx-turn, .la-globe.la-on .la-globe__fx-turn { animation: la-globe-turn 0.95s both; }
.la-globe:hover .la-globe__fx-turn-a, .la-globe.la-on .la-globe__fx-turn-a { animation: la-globe-turn-a 0.95s both; }
.la-globe:hover .la-globe__fx-turn-b, .la-globe.la-on .la-globe__fx-turn-b { animation: la-globe-turn-b 0.95s both; }
.la-globe:hover .la-globe__fx-turn-c, .la-globe.la-on .la-globe__fx-turn-c { animation: la-globe-turn-c 0.95s both; }
.la-globe:hover .la-globe__fx-turn-d, .la-globe.la-on .la-globe__fx-turn-d { animation: la-globe-turn-d 0.95s both; }
@keyframes la-globe-grid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.158% { opacity: 0; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: linear; }
  95%, 100% { opacity: 1; }
}
@keyframes la-globe-turn {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.158% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.421%, 45.263% { opacity: 1; transform: rotate(23deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 95% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-globe-turn-a {
  3.158% { rx: 4px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  12.905% { rx: 3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  23.032% { rx: 0px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  23.221% { rx: 0.1px; stroke-dashoffset: .25; animation-timing-function: linear; }
  43.284% { rx: 8.2px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  43.474% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  55.663% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  55.842% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  69.347% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  69.537% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  83.6% { rx: 4.9px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  93.158%, 100% { rx: 4px; stroke-dashoffset: -.25; }
}
@keyframes la-globe-turn-b {
  3.158% { rx: 4px; stroke-dashoffset: .25; animation-timing-function: linear; }
  12.716% { rx: 4.9px; stroke-dashoffset: .25; animation-timing-function: linear; }
  26.779% { rx: 8.3px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  26.968% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  40.474% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  40.663% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  52.842% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  53.032% { rx: 8.2px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  73.095% { rx: 0.1px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  73.284% { rx: 0px; stroke-dashoffset: .25; animation-timing-function: linear; }
  83.411% { rx: 3px; stroke-dashoffset: .25; animation-timing-function: linear; }
  93.158%, 100% { rx: 4px; stroke-dashoffset: .25; }
}
@keyframes la-globe-turn-c {
  3.158% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  23.032% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  23.221% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  37.474% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  37.663% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  45.158% { rx: 5.4px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  55.663% { rx: 0px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  55.842% { rx: 0.1px; stroke-dashoffset: .25; animation-timing-function: linear; }
  67.284% { rx: 5.4px; stroke-dashoffset: .25; animation-timing-function: linear; }
  77.6% { rx: 8.3px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  77.779% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  93.158%, 100% { rx: 10px; stroke-dashoffset: .25; }
}
@keyframes la-globe-turn-d {
  3.158% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  18.537% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  18.716% { rx: 8.3px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  29.032% { rx: 5.4px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  40.474% { rx: 0.1px; stroke-dashoffset: -.25; animation-timing-function: steps(1, end); }
  40.663% { rx: 0px; stroke-dashoffset: .25; animation-timing-function: linear; }
  51.158% { rx: 5.4px; stroke-dashoffset: .25; animation-timing-function: linear; }
  58.663% { rx: 8.3px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  58.842% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: linear; }
  73.095% { rx: 10px; stroke-dashoffset: .25; animation-timing-function: steps(1, end); }
  73.284% { rx: 10px; stroke-dashoffset: -.25; animation-timing-function: linear; }
  93.158%, 100% { rx: 10px; stroke-dashoffset: -.25; }
}
@media (prefers-reduced-motion: reduce) { .la-globe .la-globe__grid, .la-globe .la-globe__fx-turn, .la-globe .la-globe__fx-turn-a, .la-globe .la-globe__fx-turn-b, .la-globe .la-globe__fx-turn-c, .la-globe .la-globe__fx-turn-d { animation: none !important; } }
`

export function GlobeIcon({ size = 24, animate, className, ...props }: GlobeIconProps) {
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
      className={`la-globe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-globe__grid">
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </g>
      <g className="la-globe__fx-turn">
        <ellipse className="la-globe__fx-turn-a" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
        <ellipse className="la-globe__fx-turn-b" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
        <ellipse className="la-globe__fx-turn-c" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
        <ellipse className="la-globe__fx-turn-d" pathLength={1} strokeDasharray=".5 .5" cx="12" cy="12" rx="10" ry="10" />
        <path className="la-globe__fx-turn-p" d="M2 12h20" />
      </g>
    </svg>
  )
}

export default GlobeIcon
