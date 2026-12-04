import type { SVGProps } from 'react'

export interface BellPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A reminder is added: the plus is twisted out to a point and screwed back in, spinning, and lands with a clunk that sets the bell ringing: it swings hard from the top of its dome, the clapper strikes the side at every turn and the bell shivers with each blow until it hangs still.
const css = `
.la-bell-plus .la-bell-plus__swing, .la-bell-plus .la-bell-plus__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-plus .la-bell-plus__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-plus:hover .la-bell-plus__swing, .la-bell-plus.la-on .la-bell-plus__swing { animation: la-bell-plus-swing 1.2s both; }
.la-bell-plus:hover .la-bell-plus__shiver, .la-bell-plus.la-on .la-bell-plus__shiver { animation: la-bell-plus-shiver 1.2s linear both; }
.la-bell-plus:hover .la-bell-plus__clapper, .la-bell-plus.la-on .la-bell-plus__clapper { animation: la-bell-plus-clapper 1.2s linear both; }
.la-bell-plus .la-bell-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-bell-plus:hover .la-bell-plus__plus, .la-bell-plus.la-on .la-bell-plus__plus { animation: la-bell-plus-plus 1.2s both; }
@keyframes la-bell-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: rotate(60deg) scale(0); animation-timing-function: steps(1, end); }
  8.33% { transform: rotate(-120deg) scale(0); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  25% { transform: rotate(12deg) scale(1.2); animation-timing-function: ease-in-out; }
  31.67% { transform: rotate(-4deg) scale(.92); animation-timing-function: ease-in-out; }
  37.5%, 100% { transform: none; }
}
@keyframes la-bell-plus-swing {
  0%, 26.67% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  42.5% { transform: rotate(-9.5deg); animation-timing-function: ease-in-out; }
  51.67% { transform: rotate(9.5deg); animation-timing-function: ease-in-out; }
  61.67% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  70.83% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  79.17% { transform: rotate(-2.8deg); animation-timing-function: ease-in-out; }
  86.67% { transform: rotate(1.1deg); animation-timing-function: ease-in-out; }
  93.33%, 100% { transform: none; }
}
@keyframes la-bell-plus-shiver {
  0% { transform: none; }
  51.67% { transform: none; }
  53.5% { transform: rotate(2.4deg); }
  55.33% { transform: rotate(-1.8deg); }
  57.17% { transform: rotate(1.2deg); }
  59% { transform: rotate(-0.72deg); }
  60.83% { transform: none; }
  61.67% { transform: none; }
  63.5% { transform: rotate(2deg); }
  65.33% { transform: rotate(-1.5deg); }
  67.17% { transform: rotate(1deg); }
  69% { transform: rotate(-0.6deg); }
  70.83% { transform: none; }
  70.83% { transform: none; }
  72.67% { transform: rotate(1.3deg); }
  74.5% { transform: rotate(-0.98deg); }
  76.33% { transform: rotate(0.65deg); }
  78.17% { transform: rotate(-0.39deg); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-plus-clapper {
  0%, 26.67% { transform: none; }
  29.58% { transform: rotate(1.35deg); }
  32.5% { transform: rotate(4.5deg); }
  35.42% { transform: rotate(7.47deg); }
  38.33% { transform: rotate(8.28deg); }
  41.25% { transform: rotate(7.18deg); }
  44.17% { transform: rotate(1.46deg); }
  47.08% { transform: rotate(-10.74deg); }
  50% { transform: rotate(-13.46deg); }
  52.92% { transform: rotate(-12.5deg); }
  55.83% { transform: rotate(2.91deg); }
  58.75% { transform: rotate(12.78deg); }
  61.67% { transform: rotate(12.78deg); }
  64.58% { transform: rotate(5.19deg); }
  67.5% { transform: rotate(-10.13deg); }
  70.42% { transform: rotate(-12.05deg); }
  73.33% { transform: rotate(-6.71deg); }
  76.25% { transform: rotate(6.64deg); }
  79.17% { transform: rotate(9.58deg); }
  82.08% { transform: rotate(4.03deg); }
  85% { transform: rotate(-4.53deg); }
  87.92% { transform: rotate(-5.05deg); }
  90.83% { transform: rotate(-0.89deg); }
  93.75% { transform: rotate(1.75deg); }
  96.67% { transform: rotate(1.04deg); }
  99.58% { transform: rotate(0.08deg); }
  102.5%, 100% { transform: none; }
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
