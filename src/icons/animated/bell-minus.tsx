import type { SVGProps } from 'react'

export interface BellMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side, the bell swings hard from the top of its dome and the clapper trails behind it, knocking each side, while the swings die away. Taken off: as the ringing dies the minus is squeezed to nothing from both ends, then shoots back out past its length and settles.
const css = `
.la-bell-minus .la-bell-minus__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-minus .la-bell-minus__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-minus:hover .la-bell-minus__swing, .la-bell-minus.la-on .la-bell-minus__swing { animation: la-bell-minus-swing 1.25s both; }
.la-bell-minus:hover .la-bell-minus__clapper, .la-bell-minus.la-on .la-bell-minus__clapper { animation: la-bell-minus-clapper 1.25s linear both; }
.la-bell-minus .la-bell-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-bell-minus:hover .la-bell-minus__minus, .la-bell-minus.la-on .la-bell-minus__minus { animation: la-bell-minus-minus 1.25s both; }
@keyframes la-bell-minus-minus {
  0%, 49.6% { transform: none; animation-timing-function: ease-in; }
  60%, 66.4% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.2% { transform: scaleX(1.3); animation-timing-function: ease-in-out; }
  87.2% { transform: scaleX(.9); animation-timing-function: ease-in-out; }
  93.6% { transform: scaleX(1.04); animation-timing-function: ease-in-out; }
  98.4%, 100% { transform: none; }
}
@keyframes la-bell-minus-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  26.4% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  36.4% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  45.6% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  54% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  61.6% { transform: rotate(1.4deg); animation-timing-function: ease-in-out; }
  68.8%, 100% { transform: none; }
}
@keyframes la-bell-minus-clapper {
  0% { transform: none; }
  2.8% { transform: rotate(1.21deg); }
  5.6% { transform: rotate(4.08deg); }
  8.4% { transform: rotate(6.87deg); }
  11.2% { transform: rotate(7.78deg); }
  14% { transform: rotate(7.11deg); }
  16.8% { transform: rotate(4.1deg); }
  19.6% { transform: rotate(-6.19deg); }
  22.4% { transform: rotate(-11.87deg); }
  25.2% { transform: rotate(-12.44deg); }
  28% { transform: rotate(-9.98deg); }
  30.8% { transform: rotate(6.18deg); }
  33.6% { transform: rotate(12.03deg); }
  36.4% { transform: rotate(11.84deg); }
  39.2% { transform: rotate(4.84deg); }
  42% { transform: rotate(-9.13deg); }
  44.8% { transform: rotate(-11.19deg); }
  47.6% { transform: rotate(-7.31deg); }
  50.4% { transform: rotate(4.77deg); }
  53.2% { transform: rotate(9.16deg); }
  56% { transform: rotate(5.73deg); }
  58.8% { transform: rotate(-2.81deg); }
  61.6% { transform: rotate(-5.93deg); }
  64.4% { transform: rotate(-2.81deg); }
  67.2% { transform: rotate(1.39deg); }
  70% { transform: rotate(1.82deg); }
  72.8% { transform: rotate(0.71deg); }
  75.6% { transform: none; }
  76.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-minus .la-bell-minus__swing, .la-bell-minus .la-bell-minus__clapper, .la-bell-minus .la-bell-minus__minus { animation: none !important; } }
`

export function BellMinusIcon({ size = 24, animate, className, ...props }: BellMinusIconProps) {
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
      className={`la-bell-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-minus__swing">
        <path d="M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" />
        <path className="la-bell-minus__minus" d="M15 8h6" />
        <path className="la-bell-minus__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
      </g>
    </svg>
  )
}

export default BellMinusIcon
