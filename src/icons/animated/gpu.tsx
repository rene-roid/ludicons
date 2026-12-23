import type { SVGProps } from 'react'

export interface GpuIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Under load: power comes in and the slot connector lights up solid, the two fans swing out their blades and spin up
// hard in opposite directions, then wind down and stop as the power goes.
const css = `
.la-gpu .la-gpu__fx-power, .la-gpu .la-gpu__fx-fan-l, .la-gpu .la-gpu__fx-fan-r { opacity: 0; }
.la-gpu .la-gpu__fx-fan-l { transform-box: view-box; transform-origin: 8px 11px; }
.la-gpu .la-gpu__fx-fan-r { transform-box: view-box; transform-origin: 16px 11px; }
.la-gpu:hover .la-gpu__fans, .la-gpu.la-on .la-gpu__fans { animation: la-gpu-run-fans 1.25s both; }
.la-gpu:hover .la-gpu__fx-power, .la-gpu.la-on .la-gpu__fx-power { animation: la-gpu-power 1.25s both; }
.la-gpu:hover .la-gpu__fx-fan-l, .la-gpu.la-on .la-gpu__fx-fan-l { animation: la-gpu-fan-l 1.25s both; }
.la-gpu:hover .la-gpu__fx-fan-r, .la-gpu.la-on .la-gpu__fx-fan-r { animation: la-gpu-fan-r 1.25s both; }
@keyframes la-gpu-run-fans {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  12% { opacity:0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity:1; }
}
@keyframes la-gpu-power {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  5% { opacity:1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity:0; }
}
@keyframes la-gpu-fan-l {
  0% { opacity:0; transform:rotate(-40deg) scale(.6); animation-timing-function: steps(1, end); }
  12% { opacity:1; transform:rotate(-40deg) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .7, .6); }
  24% { opacity:1; transform:rotate(80deg); animation-timing-function: linear; }
  60% { opacity:1; transform:rotate(700deg); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  84% { opacity:1; transform:rotate(960deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.9% { opacity:1; transform:rotate(980deg) scale(.6); animation-timing-function: steps(1, end); }
  90% { opacity:0; transform:rotate(980deg) scale(.6); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:rotate(980deg) scale(.6); }
}
@keyframes la-gpu-fan-r {
  0% { opacity:0; transform:rotate(40deg) scale(.6); animation-timing-function: steps(1, end); }
  12% { opacity:1; transform:rotate(40deg) scale(.6); animation-timing-function: cubic-bezier(.4, 0, .7, .6); }
  24% { opacity:1; transform:rotate(-80deg); animation-timing-function: linear; }
  60% { opacity:1; transform:rotate(-700deg); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  84% { opacity:1; transform:rotate(-960deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.9% { opacity:1; transform:rotate(-980deg) scale(.6); animation-timing-function: steps(1, end); }
  90% { opacity:0; transform:rotate(-980deg) scale(.6); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:rotate(-980deg) scale(.6); }
}
@media (prefers-reduced-motion: reduce) { .la-gpu .la-gpu__fans, .la-gpu .la-gpu__fx-power, .la-gpu .la-gpu__fx-fan-l, .la-gpu .la-gpu__fx-fan-r { animation: none !important; } }
`

export function GpuIcon({ size = 24, animate, className, ...props }: GpuIconProps) {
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
      className={`la-gpu${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 17h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2" />
      <path d="M2 21V3" />
      <path d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
      <g className="la-gpu__fans">
        <circle cx="16" cy="11" r="2" />
        <circle cx="8" cy="11" r="2" />
      </g>
      {/* the powered connector, and the blades */}
      <path className="la-gpu__fx-power" fill="currentColor" d="M7 17v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3" />
      <path className="la-gpu__fx-fan-l" fill="currentColor" stroke="none" d="M8.00 11.40C5.40 10.60 4.90 8.00 7.20 7.20C9.50 6.70 10.20 9.10 8.00 11.40zM7.65 10.80C9.65 8.95 12.15 9.82 11.69 12.21C10.97 14.45 8.55 13.86 7.65 10.80zM8.35 10.80C8.95 13.45 6.95 15.18 5.11 13.59C3.53 11.85 5.25 10.04 8.35 10.80z" />
      <path className="la-gpu__fx-fan-r" fill="currentColor" stroke="none" d="M16.00 11.40C13.40 10.60 12.90 8.00 15.20 7.20C17.50 6.70 18.20 9.10 16.00 11.40zM15.65 10.80C17.65 8.95 20.15 9.82 19.69 12.21C18.97 14.45 16.55 13.86 15.65 10.80zM16.35 10.80C16.95 13.45 14.95 15.18 13.11 13.59C11.53 11.85 13.25 10.04 16.35 10.80z" />
    </svg>
  )
}

export default GpuIcon
