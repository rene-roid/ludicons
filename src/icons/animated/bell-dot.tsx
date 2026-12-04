import type { SVGProps } from 'react'

export interface BellDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A notification lands: the dot crouches, hops up and drops back onto the bell with a squash, and the jolt sets it ringing: it swings hard from the top of its dome, the trailing clapper whacks the side at every turn and the bell shivers with each blow until it hangs still.
const css = `
.la-bell-dot { overflow: visible; }
.la-bell-dot .la-bell-dot__swing, .la-bell-dot .la-bell-dot__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-dot .la-bell-dot__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-dot:hover .la-bell-dot__swing, .la-bell-dot.la-on .la-bell-dot__swing { animation: la-bell-dot-swing 1.2s both; }
.la-bell-dot:hover .la-bell-dot__shiver, .la-bell-dot.la-on .la-bell-dot__shiver { animation: la-bell-dot-shiver 1.2s linear both; }
.la-bell-dot:hover .la-bell-dot__clapper, .la-bell-dot.la-on .la-bell-dot__clapper { animation: la-bell-dot-clapper 1.2s linear both; }
.la-bell-dot .la-bell-dot__dot { transform-box: fill-box; transform-origin: 50% 100%; }
.la-bell-dot:hover .la-bell-dot__dot, .la-bell-dot.la-on .la-bell-dot__dot { animation: la-bell-dot-dot 1.2s both; }
@keyframes la-bell-dot-dot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9.17% { transform: scale(1.2, .78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateY(-2.4px) scale(.88, 1.14); animation-timing-function: ease-out; }
  20% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.5% { transform: scale(1.24, .74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17%, 100% { transform: none; }
}
@keyframes la-bell-dot-swing {
  0%, 27.5% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  44.17% { transform: rotate(-9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  54.17% { transform: rotate(9.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  64.17% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  74.17% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-bell-dot-shiver {
  0% { transform: none; }
  54.17% { transform: none; }
  56% { transform: rotate(2.4deg); }
  57.83% { transform: rotate(-1.8deg); animation-timing-function: ease-out; }
  60.67% { transform: none; }
  64.17% { transform: none; }
  66% { transform: rotate(1.8deg); }
  67.83% { transform: rotate(-1.35deg); animation-timing-function: ease-out; }
  70.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-dot-clapper {
  0%, 27.5% { transform: none; }
  30% { transform: none; }
  32.5% { transform: rotate(-0.26deg); }
  35% { transform: rotate(-2.07deg); }
  37.5% { transform: rotate(-4.96deg); }
  40% { transform: rotate(-8deg); }
  42.5% { transform: rotate(-10.43deg); }
  45% { transform: rotate(-11.95deg); }
  47.5% { transform: rotate(-12.56deg); }
  50% { transform: rotate(-3.13deg); }
  52.5% { transform: rotate(7.27deg); }
  55% { transform: rotate(11.51deg); }
  57.5% { transform: rotate(12.56deg); }
  60% { transform: rotate(4.75deg); }
  62.5% { transform: rotate(-4.51deg); }
  65% { transform: rotate(-9.01deg); }
  67.5% { transform: rotate(-10.26deg); }
  70% { transform: rotate(-3.97deg); }
  72.5% { transform: rotate(2.56deg); }
  75% { transform: rotate(6.07deg); }
  77.5% { transform: rotate(7.16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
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
