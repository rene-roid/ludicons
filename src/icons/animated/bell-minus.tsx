import type { SVGProps } from 'react'

export interface BellMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hushed: the bell is ringing hard, swung from the top of its dome with the clapper whacking each side; the
// minus draws back and is jabbed into the bell like a button, and the ringing stops dead: the bell shudders
// to a halt with one last knock of the clapper and hangs still while the minus springs back out.
const css = `
.la-bell-minus .la-bell-minus__swing, .la-bell-minus .la-bell-minus__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-minus .la-bell-minus__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-minus .la-bell-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-bell-minus:hover .la-bell-minus__swing, .la-bell-minus.la-on .la-bell-minus__swing { animation: la-bell-minus-swing 1.15s both; }
.la-bell-minus:hover .la-bell-minus__shiver, .la-bell-minus.la-on .la-bell-minus__shiver { animation: la-bell-minus-shiver 1.15s linear both; }
.la-bell-minus:hover .la-bell-minus__clapper, .la-bell-minus.la-on .la-bell-minus__clapper { animation: la-bell-minus-clapper 1.15s linear both; }
.la-bell-minus:hover .la-bell-minus__minus, .la-bell-minus.la-on .la-bell-minus__minus { animation: la-bell-minus-minus 1.15s both; }
@keyframes la-bell-minus-minus {
  0%, 26% { transform: none; animation-timing-function: ease-in-out; }
  37% { transform: translateX(1.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.5% { transform: translateX(-2.8px) scaleX(.9); animation-timing-function: ease-out; }
  47%, 56% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: translateX(.7px); animation-timing-function: ease-in-out; }
  72% { transform: translateX(-.3px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@keyframes la-bell-minus-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  17.39% { transform: rotate(-9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  27.83% { transform: rotate(9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  38.26% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  43.5%, 100% { transform: none; }
}
@keyframes la-bell-minus-shiver {
  0% { transform: none; }
  27.83% { transform: none; }
  29.74% { transform: rotate(2.4deg); }
  31.65% { transform: rotate(-1.8deg); }
  33.57% { transform: rotate(1.2deg); }
  35.48% { transform: rotate(-0.72deg); }
  37.39% { transform: none; }
  38.26% { transform: none; }
  40.17% { transform: rotate(2deg); }
  42% { transform: rotate(-0.6deg); }
  43.5% { transform: none; }
  45% { transform: rotate(3deg); }
  46.5% { transform: rotate(-2.4deg); }
  48% { transform: rotate(1.8deg); }
  49.5% { transform: rotate(-1.2deg); }
  51% { transform: rotate(0.7deg); }
  52.5% { transform: rotate(-0.35deg); }
  54%, 100% { transform: none; }
}
@keyframes la-bell-minus-clapper {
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
  43.5% { transform: rotate(-6deg); animation-timing-function: ease-out; }
  47% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  51% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  55% { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  59%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-minus .la-bell-minus__swing, .la-bell-minus .la-bell-minus__shiver, .la-bell-minus .la-bell-minus__clapper, .la-bell-minus .la-bell-minus__minus { animation: none !important; } }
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
        <g className="la-bell-minus__shiver">
          <path d="M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" />
          <path className="la-bell-minus__minus" d="M15 8h6" />
          <path className="la-bell-minus__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
    </svg>
  )
}

export default BellMinusIcon
