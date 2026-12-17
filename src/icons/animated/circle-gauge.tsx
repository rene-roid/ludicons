import type { SVGProps } from 'react'

export interface CircleGaugeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Revved: the needle sinks back anticlockwise round the dial to zero at the lower left and rests there a beat; then
// the throttle is floored and it sweeps clockwise all the way round, past its reading into the open top of the dial,
// shivers against the stop and eases back to its reading.
// The needle turns about the hub's centre. Its tip reaches r 9.9 (10.9 with the cap), inside the ring's stroke band
// (r 9 to 11), so wherever the dial is closed the ring is drawn over it and the tip slips under the rim; in the gap it
// stays at least .6u clear of the ring's ends.
const css = `
.la-circle-gauge .la-circle-gauge__needle { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-gauge:hover .la-circle-gauge__needle, .la-circle-gauge.la-on .la-circle-gauge__needle { animation: la-circle-gauge-rev 1.25s both; }
@keyframes la-circle-gauge-rev {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: rotate(-180deg); animation-timing-function: ease-out; }
  36% { transform: rotate(-176deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  52% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  57% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  62% { transform: rotate(8deg); animation-timing-function: ease-in-out; }
  67% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  71% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-gauge .la-circle-gauge__needle { animation: none !important; } }
`

export function CircleGaugeIcon({ size = 24, animate, className, ...props }: CircleGaugeIconProps) {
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
      className={`la-circle-gauge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-gauge__needle" d="M13.4 10.6 19 5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M15.6 2.7a10 10 0 1 0 5.7 5.7" />
    </svg>
  )
}

export default CircleGaugeIcon
