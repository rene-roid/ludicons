import { type SVGProps, useId } from 'react'

export interface HandbagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bagged: the handle is laid down over the front, then picked up again with a pull that the bag gives under, and as
// it comes up the bag fills solid behind it; then the ink sinks away.
const css = `
.la-handbag .la-handbag__fx-solid { opacity: 0; }
.la-handbag .la-handbag__fx-level { opacity: 0; transform: translateY(16px); }
.la-handbag:hover .la-handbag__bag, .la-handbag.la-on .la-handbag__bag { animation: la-handbag-bag 0.95s both; }
.la-handbag:hover .la-handbag__handle, .la-handbag.la-on .la-handbag__handle { animation: la-handbag-handle 0.95s both; }
.la-handbag:hover .la-handbag__fx-level, .la-handbag.la-on .la-handbag__fx-level { animation: la-handbag-level 0.95s both; }
.la-handbag:hover .la-handbag__fx-solid, .la-handbag.la-on .la-handbag__fx-solid { animation: la-handbag-solid 0.95s both; }
@keyframes la-handbag-bag {
  0%, 47% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.11%, 100% { transform: none; }
}
@keyframes la-handbag-handle {
  0%, 2.11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 28% { transform: translate(0px, 6px); animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-handbag-level {
  0%, 35% { opacity: 1; transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55%, 72.63% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { opacity: 1; transform: translate(0px, 16px); }
}
@keyframes la-handbag-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35% { opacity: 1; animation-timing-function: steps(1, end); }
  95.79%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-handbag .la-handbag__bag, .la-handbag .la-handbag__handle, .la-handbag .la-handbag__fx-level, .la-handbag .la-handbag__fx-solid { animation: none !important; } }
`

export function HandbagIcon({ size = 24, animate, className, ...props }: HandbagIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bagId = `la-handbag-bag-${uid}`
  const darkId = `la-handbag-dark-${uid}`
  const strapId = `la-handbag-strap-${uid}`
  const aboveId = `la-handbag-above-${uid}`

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
      className={`la-handbag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bagId}>
          <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={darkId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-handbag__fx-level" d="M0 7h24v16H0z" fill="#000" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={strapId}>
          <path className="la-handbag__fx-level" d="M0 7h24v16H0z" fill="#fff" stroke="none" />
          <path className="la-handbag__handle" d="M8 11V6a4 4 0 0 1 8 0v5" stroke="#000" strokeWidth={1.8} />
        </mask>
        <clipPath id={aboveId}>
          <path d="M0 0h24v8H0z" />
        </clipPath>
      </defs>
      <g className="la-handbag__bag">
        <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
        <g mask={`url(#${darkId})`}>
          <path className="la-handbag__handle" d="M8 11V6a4 4 0 0 1 8 0v5" />
        </g>
        <g className="la-handbag__fx-solid">
          <g clipPath={`url(#${bagId})`}>
            <path className="la-handbag__fx-solid-in" d="M0 7h24v16H0z" fill="currentColor" stroke="none" mask={`url(#${strapId})`} />
          </g>
          <g clipPath={`url(#${aboveId})`}>
            <path className="la-handbag__fx-solid-in la-handbag__handle" d="M8 11V6a4 4 0 0 1 8 0v5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default HandbagIcon
