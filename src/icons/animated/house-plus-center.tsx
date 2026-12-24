import { type SVGProps, useId } from 'react'

export interface HousePlusCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The plus is the glazing bar of a window: ink runs down over the house and leaves a lit window open round the plus,
// which winds back and turns a quarter with a click, as in house-plus; then the ink runs back up.
const css = `
.la-house-plus-center .la-house-plus-center__fx-night { opacity: 0; transform: translateY(-21px); }
.la-house-plus-center .la-house-plus-center__plus { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-plus-center:hover .la-house-plus-center__fx-night, .la-house-plus-center.la-on .la-house-plus-center__fx-night { animation: la-house-plus-center-night 1.05s both; }
.la-house-plus-center:hover .la-house-plus-center__plus, .la-house-plus-center.la-on .la-house-plus-center__plus { animation: la-house-plus-center-click 1.05s both; }
@keyframes la-house-plus-center-night {
  0%, 2% { opacity: 1; transform: translateY(-21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { opacity: 1; transform: translateY(-21px); }
}
@keyframes la-house-plus-center-click {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 39% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 99% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-plus-center .la-house-plus-center__fx-night, .la-house-plus-center .la-house-plus-center__plus { animation: none !important; } }
`

export function HousePlusCenterIcon({ size = 24, animate, className, ...props }: HousePlusCenterIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-house-plus-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-plus-center-house-${id}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-plus-center-window-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <rect x="7.7" y="8.7" width="8.6" height="8.6" rx=".8" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-house-plus-center-window-${id})`}>
        <g clipPath={`url(#la-house-plus-center-house-${id})`}>
          <path className="la-house-plus-center__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <g className="la-house-plus-center__plus">
        <path d="M12 10v6" />
        <path d="M9 13h6" />
      </g>
    </svg>
  )
}

export default HousePlusCenterIcon
