import type { SVGProps } from 'react'

export interface BellPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side, the bell swings hard from the top of its dome and the clapper trails behind it, knocking each side, while the swings die away. Added: as the ringing dies the plus is twisted out of its notch, spins back in and is screwed home with a spring.
const css = `
.la-bell-plus .la-bell-plus__swing { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-plus .la-bell-plus__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-plus:hover .la-bell-plus__swing, .la-bell-plus.la-on .la-bell-plus__swing { animation: la-bell-plus-swing 1.25s both; }
.la-bell-plus:hover .la-bell-plus__clapper, .la-bell-plus.la-on .la-bell-plus__clapper { animation: la-bell-plus-clapper 1.25s linear both; }
.la-bell-plus .la-bell-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-bell-plus:hover .la-bell-plus__plus, .la-bell-plus.la-on .la-bell-plus__plus { animation: la-bell-plus-plus 1.25s both; }
@keyframes la-bell-plus-plus {
  0%, 48% { transform: none; animation-timing-function: ease-in; }
  60%, 64% { transform: rotate(90deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: rotate(-14deg) scale(1.22); animation-timing-function: ease-in-out; }
  88.8% { transform: rotate(5deg) scale(.95); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@keyframes la-bell-plus-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  26.4% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  36.4% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  45.6% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  54% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  61.6% { transform: rotate(1.4deg); animation-timing-function: ease-in-out; }
  68.8%, 100% { transform: none; }
}
@keyframes la-bell-plus-clapper {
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
@media (prefers-reduced-motion: reduce) { .la-bell-plus .la-bell-plus__swing, .la-bell-plus .la-bell-plus__clapper, .la-bell-plus .la-bell-plus__plus { animation: none !important; } }
`

export function BellPlusIcon({ size = 24, animate, className, ...props }: BellPlusIconProps) {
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
      className={`la-bell-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-plus__swing">
        <path d="M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332" />
        <g className="la-bell-plus__plus">
          <path d="M15 8h6" />
          <path d="M18 5v6" />
        </g>
        <path className="la-bell-plus__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
      </g>
    </svg>
  )
}

export default BellPlusIcon
