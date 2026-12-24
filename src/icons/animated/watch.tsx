import { type SVGProps } from 'react'

export interface WatchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time goes by, as in clock: the long hand sweeps once round the dial with a wedge of ink trailing behind it, which
// closes up as the hand comes to rest. Lucide draws both hands as one path, so two stand-ins take over while the long
// one turns.
const css = `
.la-watch .la-watch__fx-minute { transform-box: view-box; transform-origin: 12px 12.2px; }
.la-watch .la-watch__fx-hour, .la-watch .la-watch__fx-minute, .la-watch .la-watch__fx-ink { opacity: 0; }
.la-watch:hover .la-watch__hands, .la-watch.la-on .la-watch__hands { animation: la-watch-hands 0.88s both; }
.la-watch:hover .la-watch__fx-hour, .la-watch.la-on .la-watch__fx-hour { animation: la-watch-fx-hour 0.88s both; }
.la-watch:hover .la-watch__fx-minute, .la-watch.la-on .la-watch__fx-minute { animation: la-watch-fx-minute 0.88s both; }
.la-watch:hover .la-watch__fx-ink, .la-watch.la-on .la-watch__fx-ink { animation: la-watch-fx-ink 0.88s both; }
@keyframes la-watch-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.11% { opacity: 0; animation-timing-function: steps(1, end); }
  87.93%, 100% { opacity: 1; }
}
@keyframes la-watch-fx-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  87.93%, 100% { opacity: 0; }
}
@keyframes la-watch-fx-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  87.71% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  87.93%, 100% { opacity: 0; transform: none; }
}
@keyframes la-watch-fx-ink {
  0% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.44% { opacity: 1; stroke-dasharray: 0.026 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.25% { opacity: 1; stroke-dasharray: 0.088 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  24.07% { opacity: 1; stroke-dasharray: 0.176 2.1; stroke-dashoffset: -0.008; animation-timing-function: linear; }
  28.88% { opacity: 1; stroke-dasharray: 0.283 2.1; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  33.69% { opacity: 1; stroke-dasharray: 0.384 2.1; stroke-dashoffset: -0.073; animation-timing-function: linear; }
  38.5% { opacity: 1; stroke-dasharray: 0.442 2.1; stroke-dashoffset: -0.142; animation-timing-function: linear; }
  43.32% { opacity: 1; stroke-dasharray: 0.439 2.1; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  48.13% { opacity: 1; stroke-dasharray: 0.381 2.1; stroke-dashoffset: -0.381; animation-timing-function: linear; }
  52.94% { opacity: 1; stroke-dasharray: 0.3 2.1; stroke-dashoffset: -0.522; animation-timing-function: linear; }
  57.75% { opacity: 1; stroke-dasharray: 0.223 2.1; stroke-dashoffset: -0.643; animation-timing-function: linear; }
  62.56% { opacity: 1; stroke-dasharray: 0.161 2.1; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  67.37% { opacity: 1; stroke-dasharray: 0.113 2.1; stroke-dashoffset: -0.812; animation-timing-function: linear; }
  72.2% { opacity: 1; stroke-dasharray: 0.045 2.1; stroke-dashoffset: -0.898; animation-timing-function: linear; }
  77.01% { opacity: 1; stroke-dasharray: 0.002 2.1; stroke-dashoffset: -0.953; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-watch .la-watch__hands, .la-watch .la-watch__fx-hour, .la-watch .la-watch__fx-minute, .la-watch .la-watch__fx-ink { animation: none !important; } }
`

export function WatchIcon({ size = 24, animate, className, ...props }: WatchIconProps) {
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
      className={`la-watch${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
      <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
      <circle cx="12" cy="12" r="6" />
      <circle className="la-watch__fx-ink" cx="12" cy="12" r="2.5" strokeWidth={5} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      <path className="la-watch__hands" d="M12 10v2.2l1.6 1" />
      <path className="la-watch__fx-hour" d="m12 12.2 1.6 1" />
      <path className="la-watch__fx-minute" d="M12 10v2.2" />
    </svg>
  )
}

export default WatchIcon
