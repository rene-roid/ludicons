import type { SVGProps } from 'react'

export interface FireExtinguisherIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fire! A flame flares up right beside it and it hops back with a start; then the hose swings up, the handle is
// squeezed, and a jet of foam beats the flame down until it is out. The hose drops and it steps back to its post. The
// hose is a stand-in whose path bends.
const css = `
.la-fire-extinguisher { overflow: visible; }
.la-fire-extinguisher .la-fire-extinguisher__fx-hose { opacity: 0; }
.la-fire-extinguisher .la-fire-extinguisher__fx-fire { opacity: 0; transform-box: view-box; transform-origin: -1.5px 23px; }
.la-fire-extinguisher .la-fire-extinguisher__fx-jet { opacity: 0; }
.la-fire-extinguisher .la-fire-extinguisher__handle { transform-box: view-box; transform-origin: 15px 3px; }
.la-fire-extinguisher .la-fire-extinguisher__all { transform-box: view-box; transform-origin: 13px 22px; }
.la-fire-extinguisher:hover .la-fire-extinguisher__all, .la-fire-extinguisher.la-on .la-fire-extinguisher__all { animation: la-fire-extinguisher-hop 1.35s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__hose, .la-fire-extinguisher.la-on .la-fire-extinguisher__hose { animation: la-fire-extinguisher-swap 1.35s steps(1, end) both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__fx-hose, .la-fire-extinguisher.la-on .la-fire-extinguisher__fx-hose { animation: la-fire-extinguisher-aim 1.35s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__fx-fire, .la-fire-extinguisher.la-on .la-fire-extinguisher__fx-fire { animation: la-fire-extinguisher-burn 1.35s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__fx-jet, .la-fire-extinguisher.la-on .la-fire-extinguisher__fx-jet { animation: la-fire-extinguisher-spray 1.35s both; }
.la-fire-extinguisher:hover .la-fire-extinguisher__handle, .la-fire-extinguisher.la-on .la-fire-extinguisher__handle { animation: la-fire-extinguisher-squeeze 1.35s both; }
@keyframes la-fire-extinguisher-hop {
  0%, 6.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.59% { transform: translate(2.6px, -2.4px) rotate(3deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  18.52%, 37.04% { transform: translateX(4.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translateX(5.4px); animation-timing-function: linear; }
  66.67% { transform: translateX(5.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.59% { transform: translateX(4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.07%, 100% { transform: none; }
}
@keyframes la-fire-extinguisher-swap {
  0% { opacity: 1; }
  19.26% { opacity: 0; }
  96.3% { opacity: 1; }
}
@keyframes la-fire-extinguisher-aim {
  0% { opacity: 0; d: path("M11 3C7.69 3 5 5.69 5 9C5 12.67 5 16.33 5 20"); animation-timing-function: steps(1, end); }
  19.26% { opacity: 1; d: path("M11 3C7.69 3 5 5.69 5 9C5 12.67 5 16.33 5 20"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { opacity: 1; d: path("M11 3C7.4 3 5.6 5 5.6 8.4C5.6 11.6 4.6 14.2 1.6 15.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; d: path("M11 3C7.4 3 5.6 5 5.6 8.2C5.6 11.2 4.6 13.6 1.4 14.6"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { opacity: 1; d: path("M11 3C7.4 3 5.6 5 5.6 8.4C5.6 11.6 4.6 14.2 1.6 15.6"); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.93% { opacity: 1; d: path("M11 3C7.69 3 5 5.69 5 9C5 12.67 5 16.33 5 20"); animation-timing-function: steps(1, end); }
  96.3%, 100% { opacity: 0; d: path("M11 3C7.69 3 5 5.69 5 9C5 12.67 5 16.33 5 20"); }
}
@keyframes la-fire-extinguisher-squeeze {
  0%, 32.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.04%, 65.19% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.59%, 100% { transform: none; }
}
@keyframes la-fire-extinguisher-burn {
  0% { opacity: 0; transform: scale(.5, .2); animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: scale(.5, .2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.59% { opacity: 1; transform: scale(1, 1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.26% { opacity: 1; transform: scale(1.02, .9) skewX(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.93% { opacity: 1; transform: scale(1, 1.08) skewX(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.59% { opacity: 1; transform: scale(1.02, .92) skewX(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78% { opacity: 1; transform: scale(1, 1.05) skewX(-3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.44% { opacity: 1; transform: translateX(-2.4px) scale(.85, .82) skewX(16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.85% { opacity: 1; transform: translateX(-2.8px) scale(.75, .7) skewX(8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.52% { opacity: 1; transform: translateX(-3.2px) scale(.6, .5) skewX(18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.44% { opacity: 1; transform: translateX(-3.4px) scale(.3, .12) skewX(14deg); animation-timing-function: steps(1, end); }
  64.52%, 100% { opacity: 0; transform: scale(.35, .15); }
}
@keyframes la-fire-extinguisher-spray {
  0% { opacity: 0; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  37.04% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: linear; }
  66.67% { opacity: 1; stroke-dashoffset: -24; animation-timing-function: steps(1, end); }
  66.74%, 100% { opacity: 0; stroke-dashoffset: -24; }
}
@media (prefers-reduced-motion: reduce) { .la-fire-extinguisher .la-fire-extinguisher__all, .la-fire-extinguisher .la-fire-extinguisher__hose, .la-fire-extinguisher .la-fire-extinguisher__fx-hose, .la-fire-extinguisher .la-fire-extinguisher__fx-fire, .la-fire-extinguisher .la-fire-extinguisher__fx-jet, .la-fire-extinguisher .la-fire-extinguisher__handle { animation: none !important; } }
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
      <path className="la-fire-extinguisher__fx-fire" fill="currentColor" stroke="none" d="M.6 12.6c.5 2 1.6 3 2.5 4.2.8 1 1.2 1.8 1.2 2.8a4.2 3.9 0 0 1-8.5 0c0-1.3.5-2.3 1.3-3.2.2 1 .7 1.5 1.3 1.5 1 0 1.3-.8 1.1-1.9-.2-1.4.1-2.6 1.1-3.4z" transform="translate(-1.5 0)" />
      <g className="la-fire-extinguisher__fx-jet">
        <path className="la-fire-extinguisher__fx-jet-a" d="M4.7 16.8.4 19" strokeDasharray="1.4 3.2" />
        <path className="la-fire-extinguisher__fx-jet-b" d="M6 19 2 22" strokeDasharray="1.4 3.2" />
      </g>
      <g className="la-fire-extinguisher__all">
        <path d="M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5" />
        <path d="M9 18h8" />
        <path className="la-fire-extinguisher__handle" d="M18 3h-3" />
        <path className="la-fire-extinguisher__hose" d="M11 3a6 6 0 0 0-6 6v11" />
        <path className="la-fire-extinguisher__fx-hose" d="M11 3C7.69 3 5 5.69 5 9C5 12.67 5 16.33 5 20" />
        <path d="M5 13h4" className="la-fire-extinguisher__strap" />
        <path d="M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z" />
      </g>
    </svg>
  )
}

export default FireExtinguisherIcon
