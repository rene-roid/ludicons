import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All aboard: three passengers take their seats at the windows one after another, the road runs past underneath as
// the bus drives on, and at the stop they get off.
const css = `
.la-bus .la-bus__fx-rider-a, .la-bus .la-bus__fx-rider-b, .la-bus .la-bus__fx-rider-c, .la-bus .la-bus__fx-road { opacity: 0; }
.la-bus:hover .la-bus__fx-rider-c, .la-bus.la-on .la-bus__fx-rider-c { animation: la-bus-rider-c 1.15s both; }
.la-bus:hover .la-bus__fx-rider-b, .la-bus.la-on .la-bus__fx-rider-b { animation: la-bus-rider-b 1.15s both; }
.la-bus:hover .la-bus__fx-rider-a, .la-bus.la-on .la-bus__fx-rider-a { animation: la-bus-rider-a 1.15s both; }
.la-bus:hover .la-bus__fx-road, .la-bus.la-on .la-bus__fx-road { animation: la-bus-road 1.15s both; }
.la-bus:hover .la-bus__stretch, .la-bus.la-on .la-bus__stretch { animation: la-bus-stretch 1.15s both; }
.la-bus:hover .la-bus__body, .la-bus.la-on .la-bus__body { animation: la-bus-body 1.15s both; }
@keyframes la-bus-rider-c {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 71.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.91% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  94.35%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bus-rider-b {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  12.17% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.57%, 71.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.91% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  94.35%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bus-rider-a {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  21.74% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.13%, 71.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.91% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  94.35%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bus-road {
  0% { opacity: 0; stroke-dasharray: 3.6 3.6; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29.57% { opacity: 1; stroke-dasharray: 3.6 3.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  83.48% { opacity: 1; stroke-dasharray: 3.6 3.6; stroke-dashoffset: 36; animation-timing-function: steps(1, end); }
  83.91%, 100% { opacity: 0; stroke-dasharray: 3.6 3.6; stroke-dashoffset: 36; }
}
@keyframes la-bus-stretch {
  0% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  29.57% { transform: translateX(23px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  45.22%, 64.35% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  83.48% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  83.91%, 100% { transform: none; }
}
@keyframes la-bus-body {
  0%, 36.52% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  46.96% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  66.09%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bus .la-bus__fx-rider-c, .la-bus .la-bus__fx-rider-b, .la-bus .la-bus__fx-rider-a, .la-bus .la-bus__fx-road, .la-bus .la-bus__stretch, .la-bus .la-bus__body { animation: none !important; } }
`

export function BusIcon({ size = 24, animate, className, ...props }: BusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const seatsId = `la-bus-seats-${uid}`
  const trackId = `la-bus-track-${uid}`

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
      className={`la-bus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={seatsId}>
          <path d="M2 5h20v7H2z" />
        </clipPath>
        <clipPath id={trackId}>
          <path className="la-bus__stretch" d="M1.5 21h21v3h-21z" />
        </clipPath>
      </defs>
      <g className="la-bus__body">
        <path d="M8 6v6" />
        <path d="M15 6v6" />
        <path d="M2 12h19.6" />
        <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
        <path d="M9 18h5" />
        <g clipPath={`url(#${seatsId})`} fill="currentColor" stroke="none">
          <circle className="la-bus__fx-rider-a" cx="5" cy="10" r="1.5" />
          <circle className="la-bus__fx-rider-b" cx="11.5" cy="10" r="1.7" />
          <circle className="la-bus__fx-rider-c" cx="17.8" cy="10" r="1.6" />
        </g>
      </g>
      <circle cx="7" cy="18" r="2" />
      <circle cx="16" cy="18" r="2" />
      <g clipPath={`url(#${trackId})`}>
        <path className="la-bus__fx-road" strokeWidth="1.5" d="M2 22.9h20" />
      </g>
    </svg>
  )
}

export default BusIcon
