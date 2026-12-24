import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BusFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going into service: the headlights come on, the windscreen goes dark from the top and its destination sign lights
// up; the blind rolls past 7 and stops at 42. Then it rolls round to blank and the windscreen clears again.
const css = `
.la-bus-front .la-bus-front__fx-glass, .la-bus-front .la-bus-front__fx-lamp { opacity: 0; }
.la-bus-front .la-bus-front__fx-lamp { transform-box: fill-box; transform-origin: center; }
.la-bus-front:hover .la-bus-front__fx-glass, .la-bus-front.la-on .la-bus-front__fx-glass { animation: la-bus-front-glass 1.15s both; }
.la-bus-front:hover .la-bus-front__shade, .la-bus-front.la-on .la-bus-front__shade { animation: la-bus-front-shade 1.15s both; }
.la-bus-front:hover .la-bus-front__fx-lamp, .la-bus-front.la-on .la-bus-front__fx-lamp { animation: la-bus-front-lamp 1.15s both; }
.la-bus-front:hover .la-bus-front__roll, .la-bus-front.la-on .la-bus-front__roll { animation: la-bus-front-roll 1.15s both; }
@keyframes la-bus-front-glass {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  95.22%, 100% { opacity: 0; }
}
@keyframes la-bus-front-shade {
  0%, 1.74% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  16.52%, 76.52% { transform: translateY(9px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.78%, 100% { transform: none; }
}
@keyframes la-bus-front-lamp {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26%, 76.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.04% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  93.48%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-bus-front-roll {
  0%, 16.52% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  28.7%, 34.78% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  46.96%, 68.7% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80.87% { transform: translateY(-27px); animation-timing-function: steps(1, end); }
  95.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bus-front .la-bus-front__fx-glass, .la-bus-front .la-bus-front__shade, .la-bus-front .la-bus-front__fx-lamp, .la-bus-front .la-bus-front__roll { animation: none !important; } }
`

export function BusFrontIcon({ size = 24, animate, className, ...props }: BusFrontIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const blindId = `la-bus-front-blind-${uid}`
  const glassId = `la-bus-front-glass-${uid}`
  const dayId = `la-bus-front-day-${uid}`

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
      className={`la-bus-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={glassId}>
          <path className="la-bus-front__shade" d="M0-7h24v9H0z" />
        </clipPath>
        <clipPath id={dayId}>
          <path className="la-bus-front__shade" d="M0 2h24v24H0z" />
        </clipPath>
        <mask id={blindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-bus-front__roll" stroke="#000" strokeWidth="1.6">
            <path strokeWidth="2" d="M10 6h4M10 33h4" />
            <path d="M10.4 13.6h3.4l-2 4.8" />
            <path d="M10.4 27.4v-4.8l-2.8 3.4h3.6M13.4 23.6c.2-1.4 2.8-1.5 2.8.2 0 1.2-1.4 2-2.8 3.6h3" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${blindId})`}>
        <g clipPath={`url(#${glassId})`}>
          <path className="la-bus-front__fx-glass" d="M4 11V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6z" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M4 6 2 7" />
      <g clipPath={`url(#${dayId})`}>
        <path d="M10 6h4" />
      </g>
      <path d="m22 7-2-1" />
      <rect width="16" height="16" x="4" y="3" rx="2" />
      <path d="M4 11h16" />
      <path d="M8 15h.01" />
      <path d="M16 15h.01" />
      <circle className="la-bus-front__fx-lamp" cx="8" cy="15" r="2" fill="currentColor" stroke="none" />
      <circle className="la-bus-front__fx-lamp" cx="16" cy="15" r="2" fill="currentColor" stroke="none" />
      <path d="M6 19v2" />
      <path d="M18 21v-2" />
    </svg>
  )
}

export default BusFrontIcon
