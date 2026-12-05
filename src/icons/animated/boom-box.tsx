import type { SVGProps } from 'react'

export interface BoomBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bass drop: the middle button is pushed down flush onto the box and the music hits. On each of two bass beats both speaker cones
// punch out (stroke-width kept at 2) and kick the whole box up off the floor; it comes down with a thud just
// past the floor and eases back to rest.
const css = `
.la-boom-box__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-boom-box__cone { transform-box: fill-box; transform-origin: center; }
.la-boom-box:hover .la-boom-box__play, .la-boom-box.la-on .la-boom-box__play { animation: la-boom-box-press 1.1s both; }
.la-boom-box:hover .la-boom-box__box, .la-boom-box.la-on .la-boom-box__box { animation: la-boom-box-hop 1.1s both; }
.la-boom-box:hover .la-boom-box__cone, .la-boom-box.la-on .la-boom-box__cone { animation: la-boom-box-punch 1.1s both; }
@keyframes la-boom-box-press {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7%, 16% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-boom-box-punch {
  0%, 20% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(1.26); stroke-width: 1.59px; animation-timing-function: ease-in-out; }
  37%, 46% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: scale(1.26); stroke-width: 1.59px; animation-timing-function: ease-in-out; }
  64%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-boom-box-hop {
  0%, 21% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37% { transform: translateY(.4px); animation-timing-function: ease-out; }
  46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { transform: translateY(.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-boom-box .la-boom-box__play, .la-boom-box .la-boom-box__box, .la-boom-box .la-boom-box__cone { animation: none !important; } }
`

export function BoomBoxIcon({ size = 24, animate, className, ...props }: BoomBoxIconProps) {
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
      className={`la-boom-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-boom-box__box">
        <path d="M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M8 8v1" />
        <path className="la-boom-box__play" pathLength={1} d="M12 8v1" />
        <path d="M16 8v1" />
        <rect width="20" height="12" x="2" y="9" rx="2" />
        <circle className="la-boom-box__cone" cx="8" cy="15" r="2" />
        <circle className="la-boom-box__cone" cx="16" cy="15" r="2" />
      </g>
    </svg>
  )
}

export default BoomBoxIcon
