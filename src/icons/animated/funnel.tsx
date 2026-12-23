import type { SVGProps } from 'react'

export interface FunnelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Only the good ones get through: a square, a triangle and a ball tumble into the funnel; the ball slips down the
// neck and drops out of the spout, and the two that do not fit are tossed back out.
const css = `
.la-funnel { overflow: visible; }
.la-funnel .la-funnel__fx-square { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-funnel .la-funnel__fx-tri { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-funnel .la-funnel__fx-ball { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-funnel:hover .la-funnel__funnel, .la-funnel.la-on .la-funnel__funnel { animation: la-funnel-thud 1.2s both; }
.la-funnel:hover .la-funnel__fx-square, .la-funnel.la-on .la-funnel__fx-square { animation: la-funnel-sq 1.2s both; }
.la-funnel:hover .la-funnel__fx-tri, .la-funnel.la-on .la-funnel__fx-tri { animation: la-funnel-tri 1.2s both; }
.la-funnel:hover .la-funnel__fx-ball, .la-funnel.la-on .la-funnel__fx-ball { animation: la-funnel-ball 1.2s both; }
@keyframes la-funnel-thud {
  0% { transform: none; animation-timing-function: linear; }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; animation-timing-function: linear; }
  26.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.17% { transform: none; animation-timing-function: linear; }
  34.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-funnel-sq {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  4.17% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  19.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.5% { opacity: 1; transform: translate(-4px, -10px) rotate(-100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  88.33% { opacity: 1; transform: translate(-8px, -6px) rotate(-180deg) scale(.4); animation-timing-function: steps(1, end); }
  88.42% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@keyframes la-funnel-tri {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.5% { opacity: 1; transform: translate(4px, -10px) rotate(100deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  93.33% { opacity: 1; transform: translate(8px, -6px) rotate(180deg) scale(.4); animation-timing-function: steps(1, end); }
  93.42% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@keyframes la-funnel-ball {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  19.17% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  34.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  39.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { opacity: 1; transform: translateY(7px); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translateY(13.5px); animation-timing-function: linear; }
  67.5% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  67.58% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@media (prefers-reduced-motion: reduce) { .la-funnel .la-funnel__funnel, .la-funnel .la-funnel__fx-square, .la-funnel .la-funnel__fx-tri, .la-funnel .la-funnel__fx-ball { animation: none !important; } }
`

export function FunnelIcon({ size = 24, animate, className, ...props }: FunnelIconProps) {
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
      className={`la-funnel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-funnel__funnel" d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
      <rect className="la-funnel__fx-square" fill="currentColor" stroke="none" x="5.9" y="4.8" width="3.5" height="3.5" rx=".5" />
      <path className="la-funnel__fx-tri" fill="currentColor" strokeWidth={1} d="M16.2 5.1l1.7 2.8h-3.4z" />
      <circle className="la-funnel__fx-ball" fill="currentColor" stroke="none" cx="12" cy="6.9" r="2" />
    </svg>
  )
}

export default FunnelIcon
