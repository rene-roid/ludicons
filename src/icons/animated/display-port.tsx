import { type SVGProps, useId } from 'react'

export interface DisplayPortIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Connected to a display: the port stretches up into a monitor, a stand slides out underneath and a line of content is
// written on the screen; then it all folds back down into the port.
const css = `
.la-display-port .la-display-port__fx-body, .la-display-port .la-display-port__fx-side, .la-display-port .la-display-port__fx-top, .la-display-port .la-display-port__fx-stand, .la-display-port .la-display-port__fx-line { opacity: 0; }
.la-display-port:hover .la-display-port__shell, .la-display-port.la-on .la-display-port__shell { animation: la-display-port-shell 1.15s both; }
.la-display-port:hover .la-display-port__fx-body, .la-display-port.la-on .la-display-port__fx-body { animation: la-display-port-fx-body 1.15s both; }
.la-display-port:hover .la-display-port__fx-side, .la-display-port.la-on .la-display-port__fx-side { animation: la-display-port-fx-side 1.15s both; }
.la-display-port:hover .la-display-port__fx-top, .la-display-port.la-on .la-display-port__fx-top { animation: la-display-port-fx-top 1.15s both; }
.la-display-port:hover .la-display-port__fx-stand, .la-display-port.la-on .la-display-port__fx-stand { animation: la-display-port-fx-stand 1.15s both; }
.la-display-port:hover .la-display-port__fx-line, .la-display-port.la-on .la-display-port__fx-line { animation: la-display-port-fx-line 1.15s both; }
@keyframes la-display-port-shell {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.61% { opacity: 0; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 1; }
}
@keyframes la-display-port-fx-body {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; }
}
@keyframes la-display-port-fx-side {
  0% { opacity: 0; stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; stroke-dasharray: .375 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.35%, 66.09% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.04% { opacity: 1; stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; stroke-dasharray: .375 2; }
}
@keyframes la-display-port-fx-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.35%, 66.09% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.04% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  93.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-display-port-fx-stand {
  0% { opacity: 0; transform: translateY(-6px); animation-timing-function: steps(1, end); }
  8.7% { opacity: 1; transform: translateY(-6px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  27.83%, 66.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.48% { opacity: 1; transform: translateY(-6px); animation-timing-function: steps(1, end); }
  83.57%, 100% { opacity: 0; transform: translateY(-6px); }
}
@keyframes la-display-port-fx-line {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.48%, 55.65% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.96% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  67.04%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-display-port .la-display-port__shell, .la-display-port .la-display-port__fx-body, .la-display-port .la-display-port__fx-side, .la-display-port .la-display-port__fx-top, .la-display-port .la-display-port__fx-stand, .la-display-port .la-display-port__fx-line { animation: none !important; } }
`

export function DisplayPortIcon({ size = 24, animate, className, ...props }: DisplayPortIconProps) {
  const id = `la-display-port-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-display-port${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-under`}><path d="M0 16.5h24V24H0z" /></clipPath>
      </defs>
      <path d="M2 12.167a2 2 0 0 0 .59 1.421" />
      <path d="m2.708 13.706 1.588 1.588" />
      <path d="M4.414 15.412a2 2 0 0 0 1.42.588" />
      <path className="la-display-port__shell" d="M6 16h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v3" />
      <path d="M7 12h10" />
      <path className="la-display-port__fx-body" d="M6 16h15a1 1 0 0 0 1-1v-3" />
      <path className="la-display-port__fx-side" pathLength={1} d="M2 12V4" />
      <path className="la-display-port__fx-side" pathLength={1} d="M22 12V4" />
      <path className="la-display-port__fx-top" d="M2 9a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1" />
      <path className="la-display-port__fx-line" pathLength={1} d="M7 7.5h5" />
      <g clipPath={`url(#${id}-under)`}>
        <path className="la-display-port__fx-stand" d="M12 16v5M8 21h8" />
      </g>
    </svg>
  )
}

export default DisplayPortIcon
