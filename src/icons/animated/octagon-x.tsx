import type { SVGProps } from 'react'

export interface OctagonXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A stop sign loose on its bolt: it slips round to one side as the X lifts off it, tilted the other way; the X slams back on
// and knocks the sign straight.
const css = `
.la-octagon-x .la-octagon-x__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-x .la-octagon-x__x { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-x:hover .la-octagon-x__jolt, .la-octagon-x.la-on .la-octagon-x__jolt { animation: la-octagon-x-jolt 1s both; }
.la-octagon-x:hover .la-octagon-x__sign, .la-octagon-x.la-on .la-octagon-x__sign { animation: la-octagon-x-slip 1s both; }
.la-octagon-x:hover .la-octagon-x__x, .la-octagon-x.la-on .la-octagon-x__x { animation: la-octagon-x-slam 1s both; }
@keyframes la-octagon-x-slip {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  27%, 39% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 100% { transform: none; }
}
@keyframes la-octagon-x-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  27%, 39% { transform: translate(.6px, -2.4px) rotate(-22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 100% { transform: none; }
}
@keyframes la-octagon-x-jolt {
  0%, 50.9% { transform: none; animation-timing-function: step-end; }
  51%, 62% { transform: translateY(1px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-octagon-x .la-octagon-x__jolt, .la-octagon-x .la-octagon-x__sign, .la-octagon-x .la-octagon-x__x { animation: none !important; } }
`

export function OctagonXIcon({ size = 24, animate, className, ...props }: OctagonXIconProps) {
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
      className={`la-octagon-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-octagon-x__jolt">
        <path className="la-octagon-x__sign" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
        <g className="la-octagon-x__x">
          <path d="m15 9-6 6" />
          <path d="m9 9 6 6" />
        </g>
      </g>
    </svg>
  )
}

export default OctagonXIcon
