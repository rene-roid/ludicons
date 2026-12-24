import { type SVGProps } from 'react'

export interface KazakhTengeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: the stem runs off and is drawn again right behind itself in one bold stroke, then the
// two bars the same way, one from the left and one from the right, and the ink settles to its normal weight.
const css = `
.la-kazakh-tenge:hover .la-kazakh-tenge__sign, .la-kazakh-tenge.la-on .la-kazakh-tenge__sign { animation: la-kazakh-tenge-weight 0.9s both; }
.la-kazakh-tenge:hover .la-kazakh-tenge__stem, .la-kazakh-tenge.la-on .la-kazakh-tenge__stem { animation: la-kazakh-tenge-stem 0.9s both; }
.la-kazakh-tenge:hover .la-kazakh-tenge__low, .la-kazakh-tenge.la-on .la-kazakh-tenge__low { animation: la-kazakh-tenge-low 0.9s both; }
.la-kazakh-tenge:hover .la-kazakh-tenge__top, .la-kazakh-tenge.la-on .la-kazakh-tenge__top { animation: la-kazakh-tenge-top 0.9s both; }
@keyframes la-kazakh-tenge-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 78.89% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-kazakh-tenge-stem {
  0%, 2.22% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  44.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  45%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-kazakh-tenge-low {
  0%, 20% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  57.78% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  58.33%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-kazakh-tenge-top {
  0%, 34.44% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  72.22% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 1.55; animation-timing-function: steps(1, end); }
  72.78%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-kazakh-tenge .la-kazakh-tenge__sign, .la-kazakh-tenge .la-kazakh-tenge__stem, .la-kazakh-tenge .la-kazakh-tenge__low, .la-kazakh-tenge .la-kazakh-tenge__top { animation: none !important; } }
`

export function KazakhTengeIcon({ size = 24, animate, className, ...props }: KazakhTengeIconProps) {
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
      className={`la-kazakh-tenge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-kazakh-tenge__sign">
        <path className="la-kazakh-tenge__stem" pathLength={1} d="M12 8v12" />
        <path className="la-kazakh-tenge__top" pathLength={1} d="M6 4h12" />
        <path className="la-kazakh-tenge__low" pathLength={1} d="M6 8h12" />
      </g>
    </svg>
  )
}

export default KazakhTengeIcon
