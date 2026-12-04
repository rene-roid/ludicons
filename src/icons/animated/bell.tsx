import type { SVGProps } from 'react'

export interface BellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side, the bell swings hard from the top of its dome and the clapper trails behind it, knocking each side, while the swings die away.
const css = `
.la-bell .la-bell__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell .la-bell__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell:hover .la-bell__swing, .la-bell.la-on .la-bell__swing { animation: la-bell-swing 1s both; }
.la-bell:hover .la-bell__clapper, .la-bell.la-on .la-bell__clapper { animation: la-bell-clapper 1s linear both; }
@keyframes la-bell-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  33% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  45.5% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  57% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  67.5% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  77% { transform: rotate(1.4deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-bell-clapper {
  0% { transform: none; }
  3.5% { transform: rotate(1.21deg); }
  7% { transform: rotate(4.08deg); }
  10.5% { transform: rotate(6.87deg); }
  14% { transform: rotate(7.78deg); }
  17.5% { transform: rotate(7.11deg); }
  21% { transform: rotate(4.1deg); }
  24.5% { transform: rotate(-6.19deg); }
  28% { transform: rotate(-11.87deg); }
  31.5% { transform: rotate(-12.44deg); }
  35% { transform: rotate(-9.98deg); }
  38.5% { transform: rotate(6.18deg); }
  42% { transform: rotate(12.03deg); }
  45.5% { transform: rotate(11.84deg); }
  49% { transform: rotate(4.84deg); }
  52.5% { transform: rotate(-9.13deg); }
  56% { transform: rotate(-11.19deg); }
  59.5% { transform: rotate(-7.31deg); }
  63% { transform: rotate(4.77deg); }
  66.5% { transform: rotate(9.16deg); }
  70% { transform: rotate(5.73deg); }
  73.5% { transform: rotate(-2.81deg); }
  77% { transform: rotate(-5.93deg); }
  80.5% { transform: rotate(-2.81deg); }
  84% { transform: rotate(1.39deg); }
  87.5% { transform: rotate(1.82deg); }
  91% { transform: rotate(0.71deg); }
  94.5% { transform: none; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell .la-bell__swing, .la-bell .la-bell__clapper { animation: none !important; } }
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
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        <path className="la-bell__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
      </g>
    </svg>
  )
}

export default BellIcon
