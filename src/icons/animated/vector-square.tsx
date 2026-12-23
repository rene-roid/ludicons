import type { SVGProps } from 'react'

export interface VectorSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bottom-right handle is picked (it turns solid) and dragged in: the whole box shrinks towards the opposite corner,
// then it is dragged back out to full size.
const css = `
.la-vector-square .la-vector-square__top, .la-vector-square .la-vector-square__left, .la-vector-square .la-vector-square__right, .la-vector-square .la-vector-square__bottom { transform-box: view-box; transform-origin: 7px 7px; }
.la-vector-square:hover .la-vector-square__top, .la-vector-square.la-on .la-vector-square__top { animation: la-vector-square-top 1.1s both; }
.la-vector-square:hover .la-vector-square__left, .la-vector-square.la-on .la-vector-square__left { animation: la-vector-square-left 1.1s both; }
.la-vector-square:hover .la-vector-square__right, .la-vector-square.la-on .la-vector-square__right { animation: la-vector-square-right 1.1s both; }
.la-vector-square:hover .la-vector-square__bottom, .la-vector-square.la-on .la-vector-square__bottom { animation: la-vector-square-bottom 1.1s both; }
.la-vector-square:hover .la-vector-square__node-tr, .la-vector-square.la-on .la-vector-square__node-tr { animation: la-vector-square-node-tr 1.1s both; }
.la-vector-square:hover .la-vector-square__node-bl, .la-vector-square.la-on .la-vector-square__node-bl { animation: la-vector-square-node-bl 1.1s both; }
.la-vector-square:hover .la-vector-square__node-br, .la-vector-square.la-on .la-vector-square__node-br { animation: la-vector-square-node-br 1.1s both, la-vector-square-pick 1.1s both; }
@keyframes la-vector-square-top {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: scaleX(.42); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-left {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: scaleY(.42); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-right {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: translateX(-5.8px) scaleY(.42); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-bottom {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: translateY(-5.8px) scaleX(.42); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-node-tr {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: translateX(-5.8px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-node-bl {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: translateY(-5.8px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-node-br {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 54% { transform: translate(-5.8px, -5.8px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-vector-square-pick {
  0% { fill: none; animation-timing-function: steps(1, end); }
  5% { fill: currentColor; animation-timing-function: steps(1, end); }
  88%, 100% { fill: none; }
}
@media (prefers-reduced-motion: reduce) { .la-vector-square .la-vector-square__top, .la-vector-square .la-vector-square__left, .la-vector-square .la-vector-square__right, .la-vector-square .la-vector-square__bottom, .la-vector-square .la-vector-square__node-tr, .la-vector-square .la-vector-square__node-bl, .la-vector-square .la-vector-square__node-br { animation: none !important; } }
`

export function VectorSquareIcon({ size = 24, animate, className, ...props }: VectorSquareIconProps) {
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
      className={`la-vector-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-vector-square__top" d="M17.055 4.533a24 24 0 0 0-10.11 0" />
      <path className="la-vector-square__right" d="M19.467 17.055a24 24 0 0 0 0-10.11" />
      <path className="la-vector-square__left" d="M4.533 6.945a24 24 0 0 0 0 10.11" />
      <path className="la-vector-square__bottom" d="M6.945 19.467a24 24 0 0 0 10.11 0" />
      <circle className="la-vector-square__node-br" cx="19" cy="19" r="2" />
      <circle className="la-vector-square__node-tr" cx="19" cy="5" r="2" />
      <circle className="la-vector-square__node-bl" cx="5" cy="19" r="2" />
      <circle cx="5" cy="5" r="2" />
    </svg>
  )
}

export default VectorSquareIcon
