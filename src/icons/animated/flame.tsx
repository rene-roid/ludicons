import { type SVGProps, useId } from 'react'

export interface FlameIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught: the flame ducks and flares up, and fire rises in it until it burns solid; it licks to one side and the
// other, and dies down again to a plain flame.
const css = `
.la-flame .la-flame__flame { transform-box: view-box; transform-origin: 12px 22px; }
.la-flame .la-flame__fx-hot { opacity: 0; }
.la-flame:hover .la-flame__flame, .la-flame.la-on .la-flame__flame { animation: la-flame-flame 1.05s both; }
.la-flame:hover .la-flame__level, .la-flame.la-on .la-flame__level { animation: la-flame-level 1.05s both; }
.la-flame:hover .la-flame__fx-hot, .la-flame.la-on .la-flame__fx-hot { animation: la-flame-hot 1.05s both; }
@keyframes la-flame-flame {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.48% { transform: scale(1.03, .94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57% { transform: scale(1, 1.06) skewX(3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.81% { transform: scale(1.01, .98) skewX(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.05% { transform: scale(1, 1.06) skewX(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48%, 100% { transform: none; }
}
@keyframes la-flame-level {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  31.43%, 56.19% { transform: translateY(-23px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90.48%, 100% { transform: none; }
}
@keyframes la-flame-hot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flame .la-flame__flame, .la-flame .la-flame__level, .la-flame .la-flame__fx-hot { animation: none !important; } }
`

export function FlameIcon({ size = 24, animate, className, ...props }: FlameIconProps) {
  const id = `la-flame-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flame${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-fuel`}>
          <path className="la-flame__level" d="M-4 23.2c3-1.8 5-1.8 8 0s5 1.8 8 0 5-1.8 8 0 5 1.8 8 0v24H-4z" />
        </clipPath>
      </defs>
      <g className="la-flame__flame">
        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
        <g clipPath={`url(#${id}-fuel)`}>
          <path className="la-flame__fx-hot" fill="currentColor" d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
        </g>
      </g>
    </svg>
  )
}

export default FlameIcon
