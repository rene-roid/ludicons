import { type SVGProps } from 'react'

export interface InfinityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An endless track: the line opens up and chases its own tail round the eight, two laps through both loops, until its head
// catches the tail and it is whole again.
const css = `
.la-infinity:hover .la-infinity__track, .la-infinity.la-on .la-infinity__track { animation: la-infinity-run 1.2s both, la-infinity-gap 1.2s both; }
@keyframes la-infinity-run {
  0% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .1, .4, 1); }
  99.9% { stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  100% { stroke-dashoffset: 0; }
}
@keyframes la-infinity-gap {
  0% { stroke-dasharray: 1 0; animation-timing-function: ease-out; }
  22%, 62% { stroke-dasharray: .6 .4; animation-timing-function: ease-in-out; }
  92%, 99.9% { stroke-dasharray: 1 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 0; }
}
@media (prefers-reduced-motion: reduce) { .la-infinity .la-infinity__track { animation: none !important; } }
`

export function InfinityIcon({ size = 24, animate, className, ...props }: InfinityIconProps) {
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
      className={`la-infinity${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-infinity__track" pathLength={1} d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />
    </svg>
  )
}

export default InfinityIcon
