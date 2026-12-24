import { type SVGProps, useId } from 'react'

export interface ContrastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Contrast: the half disc turns solid and its negative fans out on the other side, black where it was white and
// white where it was black; then the two sides are swapped over, held, swapped back, and it folds up again.
const css = `
.la-contrast .la-contrast__fan, .la-contrast .la-contrast__turn, .la-contrast .la-contrast__fx-black { transform-box: view-box; transform-origin: 12px 12px; }
.la-contrast .la-contrast__fx-black { opacity: 0; }
.la-contrast .la-contrast__fx-half { opacity: 0; }
.la-contrast:hover .la-contrast__fx-black, .la-contrast.la-on .la-contrast__fx-black { animation: la-contrast-fan 1.4s both, la-contrast-black-show 1.4s both; }
.la-contrast:hover .la-contrast__turn, .la-contrast.la-on .la-contrast__turn { animation: la-contrast-swap 1.4s both; }
.la-contrast:hover .la-contrast__fx-half, .la-contrast.la-on .la-contrast__fx-half { animation: la-contrast-half 1.4s both; }
.la-contrast:hover .la-contrast__outline, .la-contrast.la-on .la-contrast__outline { animation: la-contrast-outline-hide 1.4s both; }
@keyframes la-contrast-fan {
  0% { transform: rotate(180deg); animation-timing-function: linear; }
  4.29% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.57% { transform: none; animation-timing-function: linear; }
  80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.57%, 100% { transform: rotate(-180deg); }
}
@keyframes la-contrast-black-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.29% { opacity: 1; animation-timing-function: steps(1, end); }
  93.57%, 100% { opacity: 0; }
}
@keyframes la-contrast-swap {
  0% { transform: none; animation-timing-function: linear; }
  27.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: rotate(180deg); animation-timing-function: linear; }
  54.29% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.14% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  67.21%, 100% { transform: none; }
}
@keyframes la-contrast-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.29% { opacity: 1; animation-timing-function: steps(1, end); }
  93.57%, 100% { opacity: 0; }
}
@keyframes la-contrast-outline-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.29% { opacity: 0; animation-timing-function: steps(1, end); }
  93.57%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-contrast .la-contrast__fx-black, .la-contrast .la-contrast__turn, .la-contrast .la-contrast__fx-half, .la-contrast .la-contrast__outline { animation: none !important; } }
`

export function ContrastIcon({ size = 24, animate, className, ...props }: ContrastIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-contrast${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-contrast-left-${uid}`}>
          <path d="M12 0v24H0V0z" />
        </clipPath>
        <mask id={`la-contrast-ring-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="12" cy="12" r="6.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <path className="la-contrast__outline" d="M12 18a6 6 0 0 0 0-12z" />
      <g className="la-contrast__turn">
        <path className="la-contrast__fx-half" fill="currentColor" stroke="none" d="M12 5.5a6.5 6.5 0 0 1 0 13z" />
        <g mask={`url(#la-contrast-ring-${uid})`}>
          <g clipPath={`url(#la-contrast-left-${uid})`}>
            <path className="la-contrast__fx-black" fill="currentColor" stroke="none" d="M12.3 2a10 10 0 0 0 0 20z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ContrastIcon
