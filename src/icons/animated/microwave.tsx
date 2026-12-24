import { type SVGProps, useId } from 'react'

export interface MicrowaveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heating up: the light comes on behind the door, heat rises in the window and the bar at the side counts down to
// nothing; when it is done the window clears from the middle and the bar fills up again.
const css = `
.la-microwave .la-microwave__hole { transform-box: view-box; transform-origin: 10px 11.5px; }
.la-microwave .la-microwave__fx-ink, .la-microwave .la-microwave__fx-heat { opacity: 0; }
.la-microwave:hover .la-microwave__hole, .la-microwave.la-on .la-microwave__hole { animation: la-microwave-hole 1.08s both; }
.la-microwave:hover .la-microwave__fx-ink, .la-microwave.la-on .la-microwave__fx-ink { animation: la-microwave-ink 1.08s both; }
.la-microwave:hover .la-microwave__fx-heat, .la-microwave.la-on .la-microwave__fx-heat { animation: la-microwave-heat 1.08s both; }
.la-microwave:hover .la-microwave__timer, .la-microwave.la-on .la-microwave__timer { animation: la-microwave-timer 1.08s both; }
@keyframes la-microwave-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  15.74% { transform: scale(0); animation-timing-function: linear; }
  68.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.3%, 100% { transform: none; }
}
@keyframes la-microwave-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.39%, 100% { opacity: 0; }
}
@keyframes la-microwave-heat {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  38.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  70.46%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; }
}
@keyframes la-microwave-timer {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  11.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  61.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  70.37% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.37%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-microwave .la-microwave__hole, .la-microwave .la-microwave__fx-ink, .la-microwave .la-microwave__fx-heat, .la-microwave .la-microwave__timer { animation: none !important; } }
`

export function MicrowaveIcon({ size = 24, animate, className, ...props }: MicrowaveIconProps) {
  const id = `la-microwave-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-microwave${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-microwave__fx-heat" pathLength={1} strokeWidth={1.4} d="M8.7 13.6c-1.1-1.3 1.1-2.8 0-4.2" />
            <path className="la-microwave__fx-heat" pathLength={1} strokeWidth={1.4} d="M11.7 13.6c-1.1-1.3 1.1-2.8 0-4.2" />
            <path className="la-microwave__hole" fill="#000" d="M7 8h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
          </g>
        </mask>
      </defs>
      <rect width="20" height="15" x="2" y="4" rx="2" />
      <rect width="8" height="7" x="6" y="8" rx="1" />
      <path className="la-microwave__timer" pathLength={1} d="M18 8v7" />
      <path d="M6 19v2" />
      <path d="M18 19v2" />
      <g mask={`url(#${id}-ink)`}>
        <path className="la-microwave__fx-ink" fill="currentColor" stroke="none" d="M7 8h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      </g>
    </svg>
  )
}

export default MicrowaveIcon
