import { type SVGProps, useId } from 'react'

export interface TrafficConeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Colours on: paint runs round the cone from left to right, over its tip and its foot, so the band between them
// stands out white; it holds, and runs off on the other side.
const css = `
.la-traffic-cone .la-traffic-cone__fx-tip, .la-traffic-cone .la-traffic-cone__fx-foot { opacity: 0; }
.la-traffic-cone:hover .la-traffic-cone__fx-tip, .la-traffic-cone.la-on .la-traffic-cone__fx-tip { animation: la-traffic-cone-tip 1s both; }
.la-traffic-cone:hover .la-traffic-cone__fx-foot, .la-traffic-cone.la-on .la-traffic-cone__fx-foot { animation: la-traffic-cone-foot 1s both; }
@keyframes la-traffic-cone-tip {
  0%, 1% { opacity: 1; transform: translate(-13px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { opacity: 1; transform: translate(13px, 0px); animation-timing-function: steps(1, end); }
  83.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-traffic-cone-foot {
  0%, 11% { opacity: 1; transform: translate(-13px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41%, 61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translate(13px, 0px); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-traffic-cone .la-traffic-cone__fx-tip, .la-traffic-cone .la-traffic-cone__fx-foot { animation: none !important; } }
`

export function TrafficConeIcon({ size = 24, animate, className, ...props }: TrafficConeIconProps) {
  const id = `la-traffic-cone-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-traffic-cone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-tip`}>
          <path d="M9.194 6.57a5 2.5 0 0 0 5.61 0L13.937 3.5a2 2 0 0 0-3.874 0z" />
        </clipPath>
        <clipPath id={`${id}-foot`}>
          <path d="M7.95 10.966a5 2.5 0 0 0 8.1 0l.899 3.174a5 2.5 0 1 1-9.9 0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-tip)`}>
        <path className="la-traffic-cone__fx-tip" fill="currentColor" stroke="none" d="M6 0h12v18H6z" />
      </g>
      <g clipPath={`url(#${id}-foot)`}>
        <path className="la-traffic-cone__fx-foot" fill="currentColor" stroke="none" d="M6 0h12v18H6z" />
      </g>
      <path d="M16.05 10.966a5 2.5 0 0 1-8.1 0" />
      <path d="m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04" />
      <path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z" />
      <path d="M9.194 6.57a5 2.5 0 0 0 5.61 0" />
    </svg>
  )
}

export default TrafficConeIcon
