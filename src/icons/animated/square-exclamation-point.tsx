import { useId, type SVGProps } from 'react'

export interface SquareExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dot is the alarm button: the stem is raised and hammers down onto it, and the whole sign lights up solid with the
// mark left in paper, twice, like a warning light.
const css = `
.la-square-exclamation-point .la-square-exclamation-point__fx-light { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-square-exclamation-point:hover .la-square-exclamation-point__sign, .la-square-exclamation-point.la-on .la-square-exclamation-point__sign { animation: la-square-exclamation-point-sign 0.95s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__mark, .la-square-exclamation-point.la-on .la-square-exclamation-point__mark { animation: la-square-exclamation-point-hide 0.95s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__stem, .la-square-exclamation-point.la-on .la-square-exclamation-point__stem { animation: la-square-exclamation-point-hammer 0.95s both; }
.la-square-exclamation-point:hover .la-square-exclamation-point__fx-light, .la-square-exclamation-point.la-on .la-square-exclamation-point__fx-light { animation: la-square-exclamation-point-flash 0.95s both; }
@keyframes la-square-exclamation-point-sign {
  0%, 35% { transform: none; animation-timing-function: ease-out; }
  38% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  52%, 100% { transform: none; }
}
@keyframes la-square-exclamation-point-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  58% { opacity: 0; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 1; }
}
@keyframes la-square-exclamation-point-hammer {
  0%, 4% { transform: none; animation-timing-function: ease-in-out; }
  22%, 27% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35%, 74% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-exclamation-point-flash {
  0% { opacity: 0; transform: scale(1.06); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: scale(1.06); animation-timing-function: ease-out; }
  47% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 0; transform: scale(1.06); animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: scale(1.06); animation-timing-function: ease-out; }
  73.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-exclamation-point .la-square-exclamation-point__sign, .la-square-exclamation-point .la-square-exclamation-point__mark, .la-square-exclamation-point .la-square-exclamation-point__stem, .la-square-exclamation-point .la-square-exclamation-point__fx-light { animation: none !important; } }
`

export function SquareExclamationPointIcon({ size = 24, animate, className, ...props }: SquareExclamationPointIconProps) {
  const id = `la-square-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-mark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M12 8v4M12 16h.01" />
        </mask>
      </defs>
      <g className="la-square-exclamation-point__sign">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-exclamation-point__mark">
          <line className="la-square-exclamation-point__stem" x1="12" x2="12" y1="8" y2="12" />
          <line x1="12" x2="12.01" y1="16" y2="16" />
        </g>
        <g mask={`url(#${id}-mark)`}>
          <rect className="la-square-exclamation-point__fx-light" width="18" height="18" x="3" y="3" rx="2" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default SquareExclamationPointIcon
