import { type SVGProps, useId } from 'react'

export interface BusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All aboard: three passengers pop up at the windows one after another, the bus sinking on its springs under each
// of them, then it drives off, the road rushing past underneath and everybody hopping with it over the bumps, until
// it is their stop and they get off.
const css = `
.la-bus .la-bus__fx-rider-a, .la-bus .la-bus__fx-rider-b, .la-bus .la-bus__fx-rider-c, .la-bus .la-bus__fx-road { opacity: 0; }
.la-bus:hover .la-bus__body, .la-bus.la-on .la-bus__body { animation: la-bus-body 1.2s both; }
.la-bus:hover .la-bus__fx-rider-a, .la-bus.la-on .la-bus__fx-rider-a { animation: la-bus-rider-a 1.2s both; }
.la-bus:hover .la-bus__fx-rider-b, .la-bus.la-on .la-bus__fx-rider-b { animation: la-bus-rider-b 1.2s both; }
.la-bus:hover .la-bus__fx-rider-c, .la-bus.la-on .la-bus__fx-rider-c { animation: la-bus-rider-c 1.2s both; }
.la-bus:hover .la-bus__fx-road, .la-bus.la-on .la-bus__fx-road { animation: la-bus-road 1.2s both; }
@keyframes la-bus-body {
  0%, 7.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.25%, 19.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.92%, 30.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.58%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65%, 100% { transform: none; }
}
@keyframes la-bus-rider-a {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  28.33% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5%, 49.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33%, 78.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  87.67%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bus-rider-b {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83%, 49.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33%, 78.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  87.67%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bus-rider-c {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17%, 49.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33%, 78.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  87.67%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-bus-road {
  0% { opacity: 0; stroke-dasharray: 4 3.5; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  39.17% { opacity: 1; stroke-dasharray: 4 3.5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  79.17% { opacity: 1; stroke-dasharray: 4 3.5; stroke-dashoffset: 30; animation-timing-function: steps(1, end); }
  79.58%, 100% { opacity: 0; stroke-dasharray: 4 3.5; stroke-dashoffset: 30; }
}
@media (prefers-reduced-motion: reduce) { .la-bus .la-bus__body, .la-bus .la-bus__fx-rider-a, .la-bus .la-bus__fx-rider-b, .la-bus .la-bus__fx-rider-c, .la-bus .la-bus__fx-road { animation: none !important; } }
`

export function BusIcon({ size = 24, animate, className, ...props }: BusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const seatsId = `la-bus-seats-${uid}`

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
      <path className="la-bus__fx-road" strokeWidth="1.5" d="M2 22.9h20" />
    </svg>
  )
}

export default BusIcon
