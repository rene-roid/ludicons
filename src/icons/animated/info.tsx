import type { SVGProps } from 'react'

export interface InfoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Here is the information: the i unfolds into lines of text. Its dot stretches into the first line and its stem
// comes apart into two more; they are held long enough to read and fold back up into the i.
const css = `
.la-info .la-info__fx-stem, .la-info .la-info__fx-one, .la-info .la-info__fx-two, .la-info .la-info__fx-three { opacity: 0; }
.la-info:hover .la-info__stem, .la-info.la-on .la-info__stem { animation: la-info-stem .95s both; }
.la-info:hover .la-info__fx-stem, .la-info.la-on .la-info__fx-stem { animation: la-info-fold .95s both; }
.la-info:hover .la-info__fx-one, .la-info.la-on .la-info__fx-one { animation: la-info-one .95s both; }
.la-info:hover .la-info__fx-two, .la-info.la-on .la-info__fx-two { animation: la-info-two .95s both; }
.la-info:hover .la-info__fx-three, .la-info.la-on .la-info__fx-three { animation: la-info-three .95s both; }
@keyframes la-info-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 1; }
}
@keyframes la-info-fold {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.63% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: linear; }
  81.05% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.79% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-info-one {
  0% { opacity: 0; stroke-dasharray: .01 3; animation-timing-function: steps(1, end); }
  4.21% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  24.21%, 65.26% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.16% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: steps(1, end); }
  83.26%, 100% { opacity: 0; stroke-dasharray: .01 3; }
}
@keyframes la-info-two {
  0% { opacity: 0; stroke-dasharray: .01 3; animation-timing-function: steps(1, end); }
  12.63% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  33.68%, 68.42% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.32% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: steps(1, end); }
  86.42%, 100% { opacity: 0; stroke-dasharray: .01 3; }
}
@keyframes la-info-three {
  0% { opacity: 0; stroke-dasharray: .01 3; animation-timing-function: steps(1, end); }
  21.05% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  42.11%, 71.58% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.47% { opacity: 1; stroke-dasharray: .01 3; animation-timing-function: steps(1, end); }
  89.58%, 100% { opacity: 0; stroke-dasharray: .01 3; }
}
@media (prefers-reduced-motion: reduce) { .la-info .la-info__stem, .la-info .la-info__fx-stem, .la-info .la-info__fx-one, .la-info .la-info__fx-two, .la-info .la-info__fx-three { animation: none !important; } }
`

export function InfoIcon({ size = 24, animate, className, ...props }: InfoIconProps) {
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
      className={`la-info${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-info__stem" d="M12 16v-4" />
      <path d="M12 8h.01" />
      <path className="la-info__fx-stem" pathLength={1} d="M12 12v2" />
      <path className="la-info__fx-stem" pathLength={1} d="M12 16v-2" />
      <path className="la-info__fx-one" pathLength={1} d="M12 8h4.5" />
      <path className="la-info__fx-one" pathLength={1} d="M12 8H7.5" />
      <path className="la-info__fx-two" pathLength={1} d="M12 12h4.5" />
      <path className="la-info__fx-two" pathLength={1} d="M12 12H7.5" />
      <path className="la-info__fx-three" pathLength={1} d="M12 16h2.5" />
      <path className="la-info__fx-three" pathLength={1} d="M12 16H9.5" />
    </svg>
  )
}

export default InfoIcon
