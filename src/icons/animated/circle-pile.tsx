import { type SVGProps } from 'react'

export interface CirclePileIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Racked up: the six balls are drawn in tight, the pile is given a third of a turn, and they open out again into the
// same neat stack.
const css = `
.la-circle-pile .la-circle-pile__rack { transform-box: view-box; transform-origin: 12px 14.333px; }
.la-circle-pile:hover .la-circle-pile__rack, .la-circle-pile.la-on .la-circle-pile__rack { animation: la-circle-pile-rack 0.98s both; }
.la-circle-pile:hover .la-circle-pile__bottom, .la-circle-pile.la-on .la-circle-pile__bottom { animation: la-circle-pile-bottom 0.98s both; }
.la-circle-pile:hover .la-circle-pile__top, .la-circle-pile.la-on .la-circle-pile__top { animation: la-circle-pile-top 0.98s both; }
.la-circle-pile:hover .la-circle-pile__right, .la-circle-pile.la-on .la-circle-pile__right { animation: la-circle-pile-right 0.98s both; }
.la-circle-pile:hover .la-circle-pile__corner-right, .la-circle-pile.la-on .la-circle-pile__corner-right { animation: la-circle-pile-corner-right 0.98s both; }
.la-circle-pile:hover .la-circle-pile__corner-left, .la-circle-pile.la-on .la-circle-pile__corner-left { animation: la-circle-pile-corner-left 0.98s both; }
.la-circle-pile:hover .la-circle-pile__left, .la-circle-pile.la-on .la-circle-pile__left { animation: la-circle-pile-left 0.98s both; }
@keyframes la-circle-pile-rack {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53% { transform: translate(0px, -1.7px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  71.43% { transform: translate(0px, -1.7px) rotate(120deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96% { transform: rotate(120deg); animation-timing-function: steps(1, end); }
  98.16%, 100% { transform: none; }
}
@keyframes la-circle-pile-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 67.35% { transform: translate(0px, -1.03px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-circle-pile-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 67.35% { transform: translate(0px, 2.05px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-circle-pile-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 67.35% { transform: translate(-0.88px, 0.51px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-circle-pile-corner-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 67.35% { transform: translate(-1.76px, -1.03px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-circle-pile-corner-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 67.35% { transform: translate(1.76px, -1.03px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@keyframes la-circle-pile-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 67.35% { transform: translate(0.88px, 0.51px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pile .la-circle-pile__rack, .la-circle-pile .la-circle-pile__bottom, .la-circle-pile .la-circle-pile__top, .la-circle-pile .la-circle-pile__right, .la-circle-pile .la-circle-pile__corner-right, .la-circle-pile .la-circle-pile__corner-left, .la-circle-pile .la-circle-pile__left { animation: none !important; } }
`

export function CirclePileIcon({ size = 24, animate, className, ...props }: CirclePileIconProps) {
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
      className={`la-circle-pile${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-pile__rack">
        <circle className="la-circle-pile__bottom" cx="12" cy="19" r="2" />
        <circle className="la-circle-pile__top" cx="12" cy="5" r="2" />
        <circle className="la-circle-pile__right" cx="16" cy="12" r="2" />
        <circle className="la-circle-pile__corner-right" cx="20" cy="19" r="2" />
        <circle className="la-circle-pile__corner-left" cx="4" cy="19" r="2" />
        <circle className="la-circle-pile__left" cx="8" cy="12" r="2" />
      </g>
    </svg>
  )
}

export default CirclePileIcon
