import { type SVGProps, useId } from 'react'

export interface CpuIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working: the pins pump in and out in turn as data goes through them, and the core lights up solid, holds, and opens
// again from the middle.
const css = `
.la-cpu .la-cpu__pins-a, .la-cpu .la-cpu__pins-b { transform-box: view-box; transform-origin: 12px 12px; }
.la-cpu .la-cpu__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-cpu .la-cpu__fx-ink { opacity: 0; }
.la-cpu:hover .la-cpu__pins-a, .la-cpu.la-on .la-cpu__pins-a { animation: la-cpu-pins-a 1.05s both; }
.la-cpu:hover .la-cpu__pins-b, .la-cpu.la-on .la-cpu__pins-b { animation: la-cpu-pins-b 1.05s both; }
.la-cpu:hover .la-cpu__hole, .la-cpu.la-on .la-cpu__hole { animation: la-cpu-hole 1.05s both; }
.la-cpu:hover .la-cpu__fx-ink, .la-cpu.la-on .la-cpu__fx-ink { animation: la-cpu-fx-ink 1.05s both; }
@keyframes la-cpu-pins-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.52%, 40.95% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55.24% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.48%, 100% { transform: none; }
}
@keyframes la-cpu-pins-b {
  0%, 14.29% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.52% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.76%, 55.24% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.48% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  87.62%, 100% { transform: none; }
}
@keyframes la-cpu-hole {
  0%, 11.43% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.29%, 60.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-cpu-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cpu .la-cpu__pins-a, .la-cpu .la-cpu__pins-b, .la-cpu .la-cpu__hole, .la-cpu .la-cpu__fx-ink { animation: none !important; } }
`

export function CpuIcon({ size = 24, animate, className, ...props }: CpuIconProps) {
  const id = `la-cpu-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-cpu${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-outside`}><path clipRule="evenodd" d="M0 0h24v24H0zM5 5v14h14V5z" /></clipPath>
        <mask id={`${id}-open`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-cpu__hole" x="8.8" y="8.8" width="6.4" height="6.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-outside)`}>
        <g className="la-cpu__pins-a">
          <path d="M12 20v2" />
          <path d="M2 7h2" />
          <path d="M17 2v2" />
          <path d="M20 12h2" />
          <path d="M2 17h2" />
          <path d="M7 2v2" />
        </g>
        <g className="la-cpu__pins-b">
          <path d="M12 2v2" />
          <path d="M17 20v2" />
          <path d="M2 12h2" />
          <path d="M20 7h2" />
          <path d="M7 20v2" />
          <path d="M20 17h2" />
        </g>
      </g>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <g mask={`url(#${id}-open)`}>
        <rect className="la-cpu__fx-ink" x="8.8" y="8.8" width="6.4" height="6.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CpuIcon
