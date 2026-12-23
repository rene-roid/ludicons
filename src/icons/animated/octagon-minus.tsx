import type { SVGProps } from 'react'

export interface OctagonMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A stop sign loose on its bolt: it slips round to one side; the minus draws back along its own line and rams the low wall,
// which knocks the sign straight again, and the minus slides back to the middle.
const css = `
.la-octagon-minus .la-octagon-minus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-minus:hover .la-octagon-minus__sign, .la-octagon-minus.la-on .la-octagon-minus__sign { animation: la-octagon-minus-slip 1s both; }
.la-octagon-minus:hover .la-octagon-minus__minus, .la-octagon-minus.la-on .la-octagon-minus__minus { animation: la-octagon-minus-ram 1s both; }
@keyframes la-octagon-minus-slip {
  0% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  27%, 39% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 100% { transform: none; }
}
@keyframes la-octagon-minus-ram {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 36% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 58% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-octagon-minus .la-octagon-minus__sign, .la-octagon-minus .la-octagon-minus__minus { animation: none !important; } }
`

export function OctagonMinusIcon({ size = 24, animate, className, ...props }: OctagonMinusIconProps) {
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
      className={`la-octagon-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-octagon-minus__sign">
        <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
        <path className="la-octagon-minus__minus" d="M8 12h8" />
      </g>
    </svg>
  )
}

export default OctagonMinusIcon
