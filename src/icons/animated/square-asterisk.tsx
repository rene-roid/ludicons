import type { SVGProps } from 'react'

export interface SquareAsteriskIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Burst like a spark in its box: the asterisk winds back and draws in tight, then bursts, its six spokes flying out from
// the middle to the walls and vanishing there, and a fresh asterisk blooms from the centre, turning into place.
// Six stand-in spokes, drawn from the centre outward, carry the dash; the real strokes hand over at both ends.
const css = `
.la-square-asterisk .la-square-asterisk__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-asterisk .la-square-asterisk__fx-rays, .la-square-asterisk .la-square-asterisk__fx-ray { opacity: 0; }
.la-square-asterisk:hover .la-square-asterisk__star, .la-square-asterisk.la-on .la-square-asterisk__star { animation: la-square-asterisk-hide 1.05s steps(1, end) both; }
.la-square-asterisk:hover .la-square-asterisk__fx-rays, .la-square-asterisk.la-on .la-square-asterisk__fx-rays { animation: la-square-asterisk-show 1.05s steps(1, end) both; }
.la-square-asterisk:hover .la-square-asterisk__spin, .la-square-asterisk.la-on .la-square-asterisk__spin { animation: la-square-asterisk-spin 1.05s both; }
.la-square-asterisk:hover .la-square-asterisk__fx-ray, .la-square-asterisk.la-on .la-square-asterisk__fx-ray { animation: la-square-asterisk-burst 1.05s both; }
@keyframes la-square-asterisk-hide {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-square-asterisk-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-square-asterisk-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24%, 28% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { transform: none; animation-timing-function: steps(1, end); }
  53% { transform: rotate(-60deg); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-square-asterisk-burst {
  0% { stroke-dasharray: .64 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-in-out; }
  24%, 28% { stroke-dasharray: .36 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  42% { stroke-dasharray: .4 3; stroke-dashoffset: -.6; opacity: 1; animation-timing-function: ease-in; }
  52% { stroke-dasharray: .1 3; stroke-dashoffset: -.9; opacity: 1; animation-timing-function: steps(1, end); }
  53% { stroke-dasharray: .1 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  95%, 100% { stroke-dasharray: .64 3; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-square-asterisk .la-square-asterisk__star, .la-square-asterisk .la-square-asterisk__fx-rays, .la-square-asterisk .la-square-asterisk__spin, .la-square-asterisk .la-square-asterisk__fx-ray { animation: none !important; } }
`

export function SquareAsteriskIcon({ size = 24, animate, className, ...props }: SquareAsteriskIconProps) {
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
      className={`la-square-asterisk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-asterisk__star">
        <path d="M12 8v8" />
        <path d="m8.5 14 7-4" />
        <path d="m8.5 10 7 4" />
      </g>
      <g className="la-square-asterisk__fx-rays">
        <g className="la-square-asterisk__spin">
          <path className="la-square-asterisk__fx-ray" pathLength={1} d="M12 12L12 5.7" />
          <path className="la-square-asterisk__fx-ray" pathLength={1} d="M12 12L17.47 8.87" />
          <path className="la-square-asterisk__fx-ray" pathLength={1} d="M12 12L17.47 15.13" />
          <path className="la-square-asterisk__fx-ray" pathLength={1} d="M12 12L12 18.3" />
          <path className="la-square-asterisk__fx-ray" pathLength={1} d="M12 12L6.53 15.13" />
          <path className="la-square-asterisk__fx-ray" pathLength={1} d="M12 12L6.53 8.87" />
        </g>
      </g>
    </svg>
  )
}

export default SquareAsteriskIcon
