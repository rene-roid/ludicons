import { type SVGProps, useId } from 'react'

export interface BalconyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The doors are thrown open: the two doors part in the middle and swing right out onto the balcony, until they
// stand wide open on either side of the doorway; then they are closed again. The middle line is swapped for the
// edges of the two doors.
const css = `
.la-balcony .la-balcony__fx-bar, .la-balcony .la-balcony__fx-left, .la-balcony .la-balcony__fx-right, .la-balcony .la-balcony__fx-top { opacity: 0; }
.la-balcony .la-balcony__fx-left, .la-balcony .la-balcony__fx-right { opacity: 1; }
.la-balcony:hover .la-balcony__middle, .la-balcony.la-on .la-balcony__middle { animation: la-balcony-middle 0.96s both; }
.la-balcony:hover .la-balcony__fx-bar, .la-balcony.la-on .la-balcony__fx-bar { animation: la-balcony-show 0.96s both; }
.la-balcony:hover .la-balcony__fx-left, .la-balcony.la-on .la-balcony__fx-left { animation: la-balcony-left 0.96s both; }
.la-balcony:hover .la-balcony__fx-right, .la-balcony.la-on .la-balcony__fx-right { animation: la-balcony-right 0.96s both; }
.la-balcony:hover .la-balcony__fx-top, .la-balcony.la-on .la-balcony__fx-top { animation: la-balcony-top 0.96s both; }
@keyframes la-balcony-middle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.6% { opacity: 0; animation-timing-function: steps(1, end); }
  97.4%, 100% { opacity: 1; }
}
@keyframes la-balcony-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.6% { opacity: 1; animation-timing-function: steps(1, end); }
  97.4%, 100% { opacity: 0; }
}
@keyframes la-balcony-left {
  0%, 3.13% { transform: none; animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  20.83% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(0, .4, .3, 1); }
  36.46%, 61.46% { transform: translate(-9.4px, -1.6px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  76.04% { transform: translate(-6px, 0px); animation-timing-function: cubic-bezier(0, .4, .3, 1); }
  93.75%, 100% { transform: none; }
}
@keyframes la-balcony-right {
  0%, 3.13% { transform: none; animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  20.83% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(0, .4, .3, 1); }
  36.46%, 61.46% { transform: translate(9.4px, -1.6px); animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  76.04% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(0, .4, .3, 1); }
  93.75%, 100% { transform: none; }
}
@keyframes la-balcony-top {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(0, .4, .3, 1); }
  36.46%, 61.46% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, 1, .8); }
  76.04% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  76.15%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-balcony .la-balcony__middle, .la-balcony .la-balcony__fx-bar, .la-balcony .la-balcony__fx-left, .la-balcony .la-balcony__fx-right, .la-balcony .la-balcony__fx-top { animation: none !important; } }
`

export function BalconyIcon({ size = 24, animate, className, ...props }: BalconyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-balcony-above-${uid}`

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
      className={`la-balcony${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={aboveId}>
          <path d="M0 0h24v15H0z" />
        </clipPath>
      </defs>
      <path className="la-balcony__fx-bar" d="M12 15v7" />
      <g className="la-balcony__fx-bar" clipPath={`url(#${aboveId})`}>
        <path className="la-balcony__fx-left" d="M12 8v10" />
        <path className="la-balcony__fx-right" d="M12 8v10" />
      </g>
      <path className="la-balcony__fx-top" pathLength={1} d="M6 8 2.6 6.4" />
      <path className="la-balcony__fx-top" pathLength={1} d="M18 8l3.4-1.6" />
      <path className="la-balcony__middle" d="M12 8v14" />
      <path d="M16 15v7" />
      <path d="M18 15V8A6 6 0 0 0 6 8h12" />
      <path d="M20 15v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5" />
      <path d="M3 15h18" />
      <path d="M6 8v7" />
      <path d="M8 15v7" />
    </svg>
  )
}

export default BalconyIcon
