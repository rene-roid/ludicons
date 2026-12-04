import type { SVGProps } from 'react'

export interface BellDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A notification lands: the dot is sucked away, pops back in swollen and its jolt sets the bell ringing: yanked to one side, it swings hard from the top of its dome while the clapper trails behind, knocking each side, and the swings die away.
const css = `
.la-bell-dot .la-bell-dot__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-dot .la-bell-dot__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-dot:hover .la-bell-dot__swing, .la-bell-dot.la-on .la-bell-dot__swing { animation: la-bell-dot-swing 1.3s both; }
.la-bell-dot:hover .la-bell-dot__clapper, .la-bell-dot.la-on .la-bell-dot__clapper { animation: la-bell-dot-clapper 1.3s linear both; }
.la-bell-dot .la-bell-dot__dot { transform-box: fill-box; transform-origin: center; }
.la-bell-dot:hover .la-bell-dot__dot, .la-bell-dot.la-on .la-bell-dot__dot { animation: la-bell-dot-dot 1.3s both; }
@keyframes la-bell-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.23% { transform: scale(0); animation-timing-function: steps(1, end); }
  11.54% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: scale(1.3); animation-timing-function: ease-in-out; }
  26.92% { transform: scale(.88); animation-timing-function: ease-in-out; }
  33.08% { transform: scale(1.06); animation-timing-function: ease-in-out; }
  39.23%, 100% { transform: none; }
}
@keyframes la-bell-dot-swing {
  0%, 23.08% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.46% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  48.46% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  58.08% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  66.92% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  75% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  82.31% { transform: rotate(1.4deg); animation-timing-function: ease-in-out; }
  89.23%, 100% { transform: none; }
}
@keyframes la-bell-dot-clapper {
  0%, 23.08% { transform: none; }
  25.77% { transform: rotate(1.21deg); }
  28.46% { transform: rotate(4.08deg); }
  31.15% { transform: rotate(6.87deg); }
  33.85% { transform: rotate(7.78deg); }
  36.54% { transform: rotate(7.11deg); }
  39.23% { transform: rotate(4.1deg); }
  41.92% { transform: rotate(-6.19deg); }
  44.62% { transform: rotate(-11.87deg); }
  47.31% { transform: rotate(-12.44deg); }
  50% { transform: rotate(-9.98deg); }
  52.69% { transform: rotate(6.18deg); }
  55.38% { transform: rotate(12.03deg); }
  58.08% { transform: rotate(11.84deg); }
  60.77% { transform: rotate(4.84deg); }
  63.46% { transform: rotate(-9.13deg); }
  66.15% { transform: rotate(-11.19deg); }
  68.85% { transform: rotate(-7.31deg); }
  71.54% { transform: rotate(4.77deg); }
  74.23% { transform: rotate(9.16deg); }
  76.92% { transform: rotate(5.73deg); }
  79.62% { transform: rotate(-2.81deg); }
  82.31% { transform: rotate(-5.93deg); }
  85% { transform: rotate(-2.81deg); }
  87.69% { transform: rotate(1.39deg); }
  90.38% { transform: rotate(1.82deg); }
  93.08% { transform: rotate(0.71deg); }
  95.77% { transform: none; }
  96.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-dot .la-bell-dot__swing, .la-bell-dot .la-bell-dot__clapper, .la-bell-dot .la-bell-dot__dot { animation: none !important; } }
`

export function BellDotIcon({ size = 24, animate, className, ...props }: BellDotIconProps) {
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
      className={`la-bell-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-dot__swing">
        <path d="M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348" />
        <circle className="la-bell-dot__dot" cx="18" cy="5" r="3" />
        <path className="la-bell-dot__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
      </g>
    </svg>
  )
}

export default BellDotIcon
