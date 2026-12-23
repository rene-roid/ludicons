import type { SVGProps } from 'react'

export interface FunnelXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing gets through: a square and a ball tumble into the funnel and the ball is already in the neck when the X
// slams down, and everything is blown back out of the top.
const css = `
.la-funnel-x { overflow: visible; }
.la-funnel-x .la-funnel-x__fx-square { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-funnel-x .la-funnel-x__fx-ball { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-funnel-x .la-funnel-x__x { transform-box: fill-box; transform-origin: center; }
.la-funnel-x:hover .la-funnel-x__funnel, .la-funnel-x.la-on .la-funnel-x__funnel { animation: la-funnel-x-thud 1.08s both; }
.la-funnel-x:hover .la-funnel-x__x, .la-funnel-x.la-on .la-funnel-x__x { animation: la-funnel-x-slam 1.08s both; }
.la-funnel-x:hover .la-funnel-x__fx-square, .la-funnel-x.la-on .la-funnel-x__fx-square { animation: la-funnel-x-sq 1.08s both; }
.la-funnel-x:hover .la-funnel-x__fx-ball, .la-funnel-x.la-on .la-funnel-x__fx-ball { animation: la-funnel-x-ball 1.08s both; }
@keyframes la-funnel-x-thud {
  0% { transform: none; animation-timing-function: linear; }
  21.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.63% { transform: none; animation-timing-function: linear; }
  29.63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.96% { transform: none; animation-timing-function: linear; }
  48.15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.85% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.96% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-funnel-x-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.81% { transform: translate(1px, -4.5px) rotate(-22deg); animation-timing-function: linear; }
  41.67% { transform: translate(1px, -4.5px) rotate(-22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.15% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-funnel-x-sq {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  4.63% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  21.3% { opacity: 1; transform: none; animation-timing-function: linear; }
  49.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.52% { opacity: 1; transform: translate(-4px, -13px) rotate(-120deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  83.33% { opacity: 1; transform: translate(-8px, -8px) rotate(-200deg) scale(.4); animation-timing-function: steps(1, end); }
  83.43% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@keyframes la-funnel-x-ball {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  12.96% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  29.63% { opacity: 1; transform: none; animation-timing-function: linear; }
  35.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.15% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.15% { opacity: 1; transform: translate(2px, -16px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  88.89% { opacity: 1; transform: translate(5px, -11px) scale(.4); animation-timing-function: steps(1, end); }
  88.98% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@media (prefers-reduced-motion: reduce) { .la-funnel-x .la-funnel-x__funnel, .la-funnel-x .la-funnel-x__x, .la-funnel-x .la-funnel-x__fx-square, .la-funnel-x .la-funnel-x__fx-ball { animation: none !important; } }
`

export function FunnelXIcon({ size = 24, animate, className, ...props }: FunnelXIconProps) {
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
      className={`la-funnel-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-funnel-x__funnel" d="M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473" />
      <g className="la-funnel-x__x">
        <path d="m16.5 3.5 5 5" />
        <path d="m21.5 3.5-5 5" />
      </g>
      <rect className="la-funnel-x__fx-square" fill="currentColor" stroke="none" x="5.9" y="4.8" width="3.5" height="3.5" rx=".5" />
      <circle className="la-funnel-x__fx-ball" fill="currentColor" stroke="none" cx="12" cy="6.9" r="2" />
    </svg>
  )
}

export default FunnelXIcon
