import type { SVGProps } from 'react'

export interface BellDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A notification lands: the dot is sucked away and pops back in swollen, and its jolt sets the bell ringing: yanked to one side, it swings hard from the top of its dome, the clapper strikes the side at every turn and the bell shivers with each blow until it hangs still.
const css = `
.la-bell-dot .la-bell-dot__swing, .la-bell-dot .la-bell-dot__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-dot .la-bell-dot__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-dot:hover .la-bell-dot__swing, .la-bell-dot.la-on .la-bell-dot__swing { animation: la-bell-dot-swing 1.15s both; }
.la-bell-dot:hover .la-bell-dot__shiver, .la-bell-dot.la-on .la-bell-dot__shiver { animation: la-bell-dot-shiver 1.15s linear both; }
.la-bell-dot:hover .la-bell-dot__clapper, .la-bell-dot.la-on .la-bell-dot__clapper { animation: la-bell-dot-clapper 1.15s linear both; }
.la-bell-dot .la-bell-dot__dot { transform-box: fill-box; transform-origin: center; }
.la-bell-dot:hover .la-bell-dot__dot, .la-bell-dot.la-on .la-bell-dot__dot { animation: la-bell-dot-dot 1.15s both; }
@keyframes la-bell-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.7% { transform: scale(0); animation-timing-function: steps(1, end); }
  10.43% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: scale(1.22); animation-timing-function: ease-in-out; }
  27.83% { transform: scale(.9); animation-timing-function: ease-in-out; }
  34.78% { transform: scale(1.04); animation-timing-function: ease-in-out; }
  40.87%, 100% { transform: none; }
}
@keyframes la-bell-dot-swing {
  0%, 23.48% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  40% { transform: rotate(-9.5deg); animation-timing-function: ease-in-out; }
  49.57% { transform: rotate(9.5deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  69.57% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  78.26% { transform: rotate(-2.8deg); animation-timing-function: ease-in-out; }
  86.09% { transform: rotate(1.1deg); animation-timing-function: ease-in-out; }
  93.04%, 100% { transform: none; }
}
@keyframes la-bell-dot-shiver {
  0% { transform: none; }
  49.57% { transform: none; }
  51.48% { transform: rotate(2.4deg); }
  53.39% { transform: rotate(-1.8deg); }
  55.3% { transform: rotate(1.2deg); }
  57.22% { transform: rotate(-0.72deg); }
  59.13% { transform: none; }
  60% { transform: none; }
  61.91% { transform: rotate(2deg); }
  63.83% { transform: rotate(-1.5deg); }
  65.74% { transform: rotate(1deg); }
  67.65% { transform: rotate(-0.6deg); }
  69.57% { transform: none; }
  69.57% { transform: none; }
  71.48% { transform: rotate(1.3deg); }
  73.39% { transform: rotate(-0.98deg); }
  75.3% { transform: rotate(0.65deg); }
  77.22% { transform: rotate(-0.39deg); }
  79.13% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-dot-clapper {
  0%, 23.48% { transform: none; }
  26.52% { transform: rotate(1.35deg); }
  29.57% { transform: rotate(4.5deg); }
  32.61% { transform: rotate(7.47deg); }
  35.65% { transform: rotate(8.28deg); }
  38.7% { transform: rotate(7.18deg); }
  41.74% { transform: rotate(1.46deg); }
  44.78% { transform: rotate(-10.74deg); }
  47.83% { transform: rotate(-13.46deg); }
  50.87% { transform: rotate(-12.5deg); }
  53.91% { transform: rotate(2.91deg); }
  56.96% { transform: rotate(12.78deg); }
  60% { transform: rotate(12.78deg); }
  63.04% { transform: rotate(5.19deg); }
  66.09% { transform: rotate(-10.13deg); }
  69.13% { transform: rotate(-12.05deg); }
  72.17% { transform: rotate(-6.71deg); }
  75.22% { transform: rotate(6.64deg); }
  78.26% { transform: rotate(9.58deg); }
  81.3% { transform: rotate(4.03deg); }
  84.35% { transform: rotate(-4.53deg); }
  87.39% { transform: rotate(-5.05deg); }
  90.43% { transform: rotate(-0.89deg); }
  93.48% { transform: rotate(1.75deg); }
  96.52% { transform: rotate(1.04deg); }
  99.57% { transform: rotate(0.08deg); }
  102.61%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-dot .la-bell-dot__swing, .la-bell-dot .la-bell-dot__shiver, .la-bell-dot .la-bell-dot__clapper, .la-bell-dot .la-bell-dot__dot { animation: none !important; } }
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
        <g className="la-bell-dot__shiver">
          <path d="M11.68 2.009A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673c-.824-.85-1.678-1.731-2.21-3.348" />
          <circle className="la-bell-dot__dot" cx="18" cy="5" r="3" />
          <path className="la-bell-dot__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
    </svg>
  )
}

export default BellDotIcon
