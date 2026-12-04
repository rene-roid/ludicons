import type { SVGProps } from 'react'

export interface BellPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A reminder is added: the plus is pressed in like a button and springs back out, and the press sets the bell ringing: it swings hard from the top of its dome, the trailing clapper whacks the side at every turn and the bell shivers with each blow until it hangs still.
const css = `
.la-bell-plus .la-bell-plus__swing, .la-bell-plus .la-bell-plus__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-plus .la-bell-plus__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-plus:hover .la-bell-plus__swing, .la-bell-plus.la-on .la-bell-plus__swing { animation: la-bell-plus-swing 1.15s both; }
.la-bell-plus:hover .la-bell-plus__shiver, .la-bell-plus.la-on .la-bell-plus__shiver { animation: la-bell-plus-shiver 1.15s linear both; }
.la-bell-plus:hover .la-bell-plus__clapper, .la-bell-plus.la-on .la-bell-plus__clapper { animation: la-bell-plus-clapper 1.15s linear both; }
.la-bell-plus .la-bell-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-bell-plus:hover .la-bell-plus__plus, .la-bell-plus.la-on .la-bell-plus__plus { animation: la-bell-plus-plus 1.15s both; }
@keyframes la-bell-plus-plus {
  0% { transform: none; animation-timing-function: ease-in-out; }
  7.83% { transform: scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.91%, 20% { transform: translate(-.8px, .8px) scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.57% { transform: scale(1.16); animation-timing-function: ease-in-out; }
  36.52% { transform: scale(.94); animation-timing-function: ease-in-out; }
  42.61%, 100% { transform: none; }
}
@keyframes la-bell-plus-swing {
  0%, 21.74% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  39.13% { transform: rotate(-9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  49.57% { transform: rotate(9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  60% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  70.43% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  80% { transform: rotate(-2deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  87.83%, 100% { transform: none; }
}
@keyframes la-bell-plus-shiver {
  0% { transform: none; }
  49.57% { transform: none; }
  51.48% { transform: rotate(2.4deg); }
  53.39% { transform: rotate(-1.8deg); }
  55.3% { transform: rotate(1.2deg); }
  57.22% { transform: rotate(-0.72deg); }
  59.13% { transform: none; }
  60% { transform: none; }
  61.91% { transform: rotate(1.8deg); }
  63.83% { transform: rotate(-1.35deg); }
  65.74% { transform: rotate(0.9deg); }
  67.65% { transform: rotate(-0.54deg); }
  69.57% { transform: none; }
  70.43% { transform: none; }
  72.35% { transform: rotate(1.1deg); }
  74.26% { transform: rotate(-0.83deg); }
  76.17% { transform: rotate(0.55deg); }
  78.09% { transform: rotate(-0.33deg); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-plus-clapper {
  0%, 21.74% { transform: none; }
  24.35% { transform: none; }
  26.96% { transform: rotate(-0.26deg); }
  29.57% { transform: rotate(-2.07deg); }
  32.17% { transform: rotate(-4.96deg); }
  34.78% { transform: rotate(-8deg); }
  37.39% { transform: rotate(-10.43deg); }
  40% { transform: rotate(-11.95deg); }
  42.61% { transform: rotate(-12.56deg); }
  45.22% { transform: rotate(-3.13deg); }
  47.83% { transform: rotate(7.27deg); }
  50.43% { transform: rotate(11.51deg); }
  53.04% { transform: rotate(12.56deg); }
  55.65% { transform: rotate(4.75deg); }
  58.26% { transform: rotate(-4.51deg); }
  60.87% { transform: rotate(-9.01deg); }
  63.48% { transform: rotate(-10.26deg); }
  66.09% { transform: rotate(-3.97deg); }
  68.7% { transform: rotate(2.56deg); }
  71.3% { transform: rotate(6.07deg); }
  73.91% { transform: rotate(7.16deg); }
  76.52% { transform: rotate(2.84deg); }
  79.13% { transform: rotate(-0.99deg); }
  81.74% { transform: rotate(-2.95deg); }
  84.35% { transform: rotate(-2.97deg); }
  86.96% { transform: rotate(-1.15deg); }
  89.57% { transform: rotate(-0.2deg); }
  92.17% { transform: none; }
  94.78% { transform: none; }
  97.39%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-plus .la-bell-plus__swing, .la-bell-plus .la-bell-plus__shiver, .la-bell-plus .la-bell-plus__clapper, .la-bell-plus .la-bell-plus__plus { animation: none !important; } }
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
        <g className="la-bell-plus__shiver">
          <path d="M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332" />
          <g className="la-bell-plus__plus">
            <path d="M15 8h6" />
            <path d="M18 5v6" />
          </g>
          <path className="la-bell-plus__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
    </svg>
  )
}

export default BellPlusIcon
