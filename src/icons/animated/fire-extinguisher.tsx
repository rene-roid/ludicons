import type { SVGProps } from 'react'

export interface FireExtinguisherIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put it out: the extinguisher steps back, the hose swings up and takes aim, the handle is squeezed and a jet of foam shoots
// out; then the handle is let go, the hose drops and it stands ready again. The hose is one path, so it is swapped for a half
// raised and a raised one.
const css = `
.la-fire-extinguisher .la-fire-extinguisher__fx-jet, .la-fire-extinguisher .la-fire-extinguisher__fx-half, .la-fire-extinguisher .la-fire-extinguisher__fx-aim { opacity: 0; }
.la-fire-extinguisher .la-fire-extinguisher__handle { transform-box: view-box; transform-origin: 15px 3px; }
.la-fire-extinguisher:hover .la-fire-extinguisher__all, .la-fire-extinguisher.la-on .la-fire-extinguisher__all { animation: la-fire-extinguisher-all 1.05s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__hose, .la-fire-extinguisher.la-on .la-fire-extinguisher__hose { animation: la-fire-extinguisher-hose 1.05s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__strap, .la-fire-extinguisher.la-on .la-fire-extinguisher__strap { animation: la-fire-extinguisher-hose 1.05s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__fx-half, .la-fire-extinguisher.la-on .la-fire-extinguisher__fx-half { animation: la-fire-extinguisher-half 1.05s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__fx-aim, .la-fire-extinguisher.la-on .la-fire-extinguisher__fx-aim { animation: la-fire-extinguisher-aim 1.05s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__handle, .la-fire-extinguisher.la-on .la-fire-extinguisher__handle { animation: la-fire-extinguisher-handle 1.05s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__fx-jet, .la-fire-extinguisher.la-on .la-fire-extinguisher__fx-jet { animation: la-fire-extinguisher-jet 1.05s both; }
@keyframes la-fire-extinguisher-all {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.143% { transform: translateX(4.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.429%, 74.286% { transform: translateX(5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.238%, 100% { transform: none; }
}
@keyframes la-fire-extinguisher-hose {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.667% { opacity: 0; animation-timing-function: steps(1, end); }
  88.571%, 100% { opacity: 1; }
}
@keyframes la-fire-extinguisher-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.667% { opacity: 1; animation-timing-function: steps(1, end); }
  12.381% { opacity: 0; animation-timing-function: steps(1, end); }
  81.905% { opacity: 1; animation-timing-function: steps(1, end); }
  88.571%, 100% { opacity: 0; }
}
@keyframes la-fire-extinguisher-aim {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.381% { opacity: 1; animation-timing-function: steps(1, end); }
  81.905%, 100% { opacity: 0; }
}
@keyframes la-fire-extinguisher-handle {
  0%, 23.81% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.524%, 72.381% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.952%, 100% { transform: none; }
}
@keyframes la-fire-extinguisher-jet {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.476% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.238% { opacity: 1; stroke-dashoffset: -19; animation-timing-function: steps(1, end); }
  75.333%, 100% { opacity: 0; stroke-dashoffset: -19; }
}
@media (prefers-reduced-motion: reduce) { .la-fire-extinguisher .la-fire-extinguisher__all, .la-fire-extinguisher .la-fire-extinguisher__hose, .la-fire-extinguisher .la-fire-extinguisher__strap, .la-fire-extinguisher .la-fire-extinguisher__fx-half, .la-fire-extinguisher .la-fire-extinguisher__fx-aim, .la-fire-extinguisher .la-fire-extinguisher__handle, .la-fire-extinguisher .la-fire-extinguisher__fx-jet { animation: none !important; } }
`

export function FireExtinguisherIcon({ size = 24, animate, className, ...props }: FireExtinguisherIconProps) {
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
      className={`la-fire-extinguisher${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-fire-extinguisher__fx-jet" strokeDasharray="1.7 3" d="M4.4 16.7 1.4 18.2M5.6 18.2 2.2 22" />
      <g className="la-fire-extinguisher__all">
        <path d="M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5" />
        <path d="M9 18h8" />
        <path className="la-fire-extinguisher__handle" d="M18 3h-3" />
        <path className="la-fire-extinguisher__hose" d="M11 3a6 6 0 0 0-6 6v11" />
        <path className="la-fire-extinguisher__fx-half" d="M11 3C7.6 3 5.3 5.3 5.3 8.7c0 3.6-.6 6.8-2.2 9.7" />
        <path className="la-fire-extinguisher__fx-aim" d="M11 3C7.4 3 5.6 5 5.6 8.3c0 3.1-1.2 5.7-4 7.2" />
        <path className="la-fire-extinguisher__strap" d="M5 13h4" />
        <path d="M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z" />
      </g>
    </svg>
  )
}

export default FireExtinguisherIcon
