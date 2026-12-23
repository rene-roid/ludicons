import type { SVGProps } from 'react'

export interface SquareExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snaps to attention: the exclamation mark nods off, leaning over on its dot, then starts awake: it whips upright into a
// hop and stamps back down, and the whole sign takes the stamp with a rigid 1px dip.
const css = `
.la-square-exclamation-point .la-square-exclamation-point__mark { transform-box: view-box; transform-origin: 12px 16px; }
.la-square-exclamation-point:hover .la-square-exclamation-point__sign, .la-square-exclamation-point.la-on .la-square-exclamation-point__sign { animation: la-square-exclamation-point-stamp 1s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__mark, .la-square-exclamation-point.la-on .la-square-exclamation-point__mark { animation: la-square-exclamation-point-attention 1s both; }
@keyframes la-square-exclamation-point-stamp {
  0%, 59% { transform: none; animation-timing-function: steps(1, end); }
  60%, 65% { transform: translateY(1px); animation-timing-function: ease-out; }
  78%, 100% { transform: none; }
}
@keyframes la-square-exclamation-point-attention {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  30%, 37% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 51% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-exclamation-point .la-square-exclamation-point__sign, .la-square-exclamation-point .la-square-exclamation-point__mark { animation: none !important; } }
`

export function SquareExclamationPointIcon({ size = 24, animate, className, ...props }: SquareExclamationPointIconProps) {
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
      className={`la-square-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-exclamation-point__sign">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-exclamation-point__mark">
          <line x1="12" x2="12" y1="8" y2="12" />
          <line x1="12" x2="12.01" y1="16" y2="16" />
        </g>
      </g>
    </svg>
  )
}

export default SquareExclamationPointIcon
