import type { SVGProps } from 'react'

export interface BellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side and let go, the bell swings hard from the top of its dome; the clapper trails behind and whacks the side at every turn, knocking the bell back with a shiver, each strike weaker, until it hangs still.
const css = `
.la-bell .la-bell__swing, .la-bell .la-bell__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell .la-bell__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell:hover .la-bell__swing, .la-bell.la-on .la-bell__swing { animation: la-bell-swing 1.15s both; }
.la-bell:hover .la-bell__shiver, .la-bell.la-on .la-bell__shiver { animation: la-bell-shiver 1.15s linear both; }
.la-bell:hover .la-bell__clapper, .la-bell.la-on .la-bell__clapper { animation: la-bell-clapper 1.15s linear both; }

@keyframes la-bell-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  17.39% { transform: rotate(-9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  27.83% { transform: rotate(9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  38.26% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  48.7% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  59.13% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  68.7% { transform: rotate(2.2deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  77.39% { transform: rotate(-0.8deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  83.48%, 100% { transform: none; }
}
@keyframes la-bell-shiver {
  0% { transform: none; }
  27.83% { transform: none; }
  29.74% { transform: rotate(2.4deg); }
  31.65% { transform: rotate(-1.8deg); }
  33.57% { transform: rotate(1.2deg); }
  35.48% { transform: rotate(-0.72deg); }
  37.39% { transform: none; }
  38.26% { transform: none; }
  40.17% { transform: rotate(2deg); }
  42.09% { transform: rotate(-1.5deg); }
  44% { transform: rotate(1deg); }
  45.91% { transform: rotate(-0.6deg); }
  47.83% { transform: none; }
  48.7% { transform: none; }
  50.61% { transform: rotate(1.6deg); }
  52.52% { transform: rotate(-1.2deg); }
  54.43% { transform: rotate(0.8deg); }
  56.35% { transform: rotate(-0.48deg); }
  58.26% { transform: none; }
  59.13% { transform: none; }
  61.04% { transform: rotate(1deg); }
  62.96% { transform: rotate(-0.75deg); }
  64.87% { transform: rotate(0.5deg); }
  66.78% { transform: rotate(-0.3deg); }
  68.7% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-clapper {
  0% { transform: none; }
  2.61% { transform: none; }
  5.22% { transform: rotate(-0.26deg); }
  7.83% { transform: rotate(-2.07deg); }
  10.43% { transform: rotate(-4.96deg); }
  13.04% { transform: rotate(-8deg); }
  15.65% { transform: rotate(-10.43deg); }
  18.26% { transform: rotate(-11.95deg); }
  20.87% { transform: rotate(-12.56deg); }
  23.48% { transform: rotate(-3.13deg); }
  26.09% { transform: rotate(7.27deg); }
  28.7% { transform: rotate(11.51deg); }
  31.3% { transform: rotate(12.56deg); }
  33.91% { transform: rotate(4.11deg); }
  36.52% { transform: rotate(-5.65deg); }
  39.13% { transform: rotate(-10.1deg); }
  41.74% { transform: rotate(-11.27deg); }
  44.35% { transform: rotate(-3.96deg); }
  46.96% { transform: rotate(3.95deg); }
  49.57% { transform: rotate(7.95deg); }
  52.17% { transform: rotate(9.11deg); }
  54.78% { transform: rotate(3.32deg); }
  57.39% { transform: rotate(-2.37deg); }
  60% { transform: rotate(-5.47deg); }
  62.61% { transform: rotate(-6.45deg); }
  65.22% { transform: rotate(-2.22deg); }
  67.83% { transform: rotate(1.44deg); }
  70.43% { transform: rotate(3.29deg); }
  73.04% { transform: rotate(3.16deg); }
  75.65% { transform: rotate(0.62deg); }
  78.26% { transform: rotate(-0.85deg); }
  80.87% { transform: rotate(-1.35deg); }
  83.48% { transform: rotate(-0.51deg); }
  86.09% { transform: rotate(-0.05deg); }
  88.7% { transform: none; }
  91.3% { transform: none; }
  93.04%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell .la-bell__swing, .la-bell .la-bell__shiver, .la-bell .la-bell__clapper { animation: none !important; } }
`

export function BellIcon({ size = 24, animate, className, ...props }: BellIconProps) {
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
      className={`la-bell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell__swing">
        <g className="la-bell__shiver">
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
          <path className="la-bell__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
    </svg>
  )
}

export default BellIcon
