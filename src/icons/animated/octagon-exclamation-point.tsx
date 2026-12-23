import type { SVGProps } from 'react'

export interface OctagonExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A stop sign loose on its bolt: it slips round to one side and its mark nods off with it, leaning right over; then the mark
// starts awake, whips the sign straight, hops, and stamps down to attention.
const css = `
.la-octagon-exclamation-point .la-octagon-exclamation-point__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-exclamation-point .la-octagon-exclamation-point__mark { transform-box: view-box; transform-origin: 12px 16px; }
.la-octagon-exclamation-point:hover .la-octagon-exclamation-point__sign, .la-octagon-exclamation-point.la-on .la-octagon-exclamation-point__sign { animation: la-octagon-exclamation-point-slip 1s both; }
.la-octagon-exclamation-point:hover .la-octagon-exclamation-point__mark, .la-octagon-exclamation-point.la-on .la-octagon-exclamation-point__mark { animation: la-octagon-exclamation-point-attention 1s both; }
@keyframes la-octagon-exclamation-point-slip {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  27%, 39% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 100% { transform: none; }
}
@keyframes la-octagon-exclamation-point-attention {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  27%, 39% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 69% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-octagon-exclamation-point .la-octagon-exclamation-point__sign, .la-octagon-exclamation-point .la-octagon-exclamation-point__mark { animation: none !important; } }
`

export function OctagonExclamationPointIcon({ size = 24, animate, className, ...props }: OctagonExclamationPointIconProps) {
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
      className={`la-octagon-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-octagon-exclamation-point__sign">
        <g className="la-octagon-exclamation-point__mark">
          <path d="M12 16h.01" />
          <path d="M12 8v4" />
        </g>
        <path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" />
      </g>
    </svg>
  )
}

export default OctagonExclamationPointIcon
