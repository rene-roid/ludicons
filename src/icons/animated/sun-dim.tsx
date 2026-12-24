import { type SVGProps, useId } from 'react'

export interface SunDimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned up on a dimmer: the sun is the knob, and as it is turned once round, each dot its notch passes lights up into a long
// bright ray until it blazes; then it is turned back down and the rays go out again one by one.
const css = `
.la-sun-dim .la-sun-dim__fx-knob, .la-sun-dim .la-sun-dim__fx-ray-0, .la-sun-dim .la-sun-dim__fx-ray-1, .la-sun-dim .la-sun-dim__fx-ray-2, .la-sun-dim .la-sun-dim__fx-ray-3, .la-sun-dim .la-sun-dim__fx-ray-4, .la-sun-dim .la-sun-dim__fx-ray-5, .la-sun-dim .la-sun-dim__fx-ray-6, .la-sun-dim .la-sun-dim__fx-ray-7 { opacity: 0; }
.la-sun-dim .la-sun-dim__notch { transform-box: view-box; transform-origin: 12px 12px; }
.la-sun-dim:hover .la-sun-dim__rays, .la-sun-dim.la-on .la-sun-dim__rays { animation: la-sun-dim-rays 1.2s both; }
.la-sun-dim:hover .la-sun-dim__disc, .la-sun-dim.la-on .la-sun-dim__disc { animation: la-sun-dim-disc 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-knob, .la-sun-dim.la-on .la-sun-dim__fx-knob { animation: la-sun-dim-knob 1.2s both; }
.la-sun-dim:hover .la-sun-dim__notch, .la-sun-dim.la-on .la-sun-dim__notch { animation: la-sun-dim-notch 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-0, .la-sun-dim.la-on .la-sun-dim__fx-ray-0 { animation: la-sun-dim-ray-0 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-1, .la-sun-dim.la-on .la-sun-dim__fx-ray-1 { animation: la-sun-dim-ray-1 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-2, .la-sun-dim.la-on .la-sun-dim__fx-ray-2 { animation: la-sun-dim-ray-2 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-3, .la-sun-dim.la-on .la-sun-dim__fx-ray-3 { animation: la-sun-dim-ray-3 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-4, .la-sun-dim.la-on .la-sun-dim__fx-ray-4 { animation: la-sun-dim-ray-4 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-5, .la-sun-dim.la-on .la-sun-dim__fx-ray-5 { animation: la-sun-dim-ray-5 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-6, .la-sun-dim.la-on .la-sun-dim__fx-ray-6 { animation: la-sun-dim-ray-6 1.2s both; }
.la-sun-dim:hover .la-sun-dim__fx-ray-7, .la-sun-dim.la-on .la-sun-dim__fx-ray-7 { animation: la-sun-dim-ray-7 1.2s both; }
@keyframes la-sun-dim-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.7% { opacity: 0; animation-timing-function: steps(1, end); }
  98.3% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sun-dim-disc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.8% { opacity: 0; animation-timing-function: steps(1, end); }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sun-dim-knob {
  0% { opacity: 0; r: 1px; animation-timing-function: steps(1, end); }
  5% { opacity: 1; r: 1px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.8% { opacity: 1; r: 5.3px; animation-timing-function: steps(1, end); }
  90% { opacity: 1; r: 5.3px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.8% { opacity: 1; r: 1px; animation-timing-function: steps(1, end); }
  95% { opacity: 0; r: 1px; }
  100% { opacity: 0; r: 1px; }
}
@keyframes la-sun-dim-notch {
  0% { transform: none; animation-timing-function: steps(1, end); }
  12.5% { transform: rotate(0deg); animation-timing-function: linear; }
  50% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  63.3% { transform: rotate(360deg); animation-timing-function: linear; }
  90% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}
@keyframes la-sun-dim-ray-0 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  14.2% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  88.3% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-1 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  17.2% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  86.7% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-2 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.7% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83.3% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.2% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-3 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  26.6% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.4% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.8% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-4 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  31.3% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.1% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.7% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.5% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-5 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  35.9% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.8% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.3% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.2% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-6 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  40.6% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.5% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.8% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@keyframes la-sun-dim-ray-7 {
  0% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  45.3% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.1% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.7% { opacity: 1; stroke-dasharray: 3 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
  100% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -3; }
}
@media (prefers-reduced-motion: reduce) { .la-sun-dim .la-sun-dim__rays, .la-sun-dim .la-sun-dim__disc, .la-sun-dim .la-sun-dim__fx-knob, .la-sun-dim .la-sun-dim__notch, .la-sun-dim .la-sun-dim__fx-ray-0, .la-sun-dim .la-sun-dim__fx-ray-1, .la-sun-dim .la-sun-dim__fx-ray-2, .la-sun-dim .la-sun-dim__fx-ray-3, .la-sun-dim .la-sun-dim__fx-ray-4, .la-sun-dim .la-sun-dim__fx-ray-5, .la-sun-dim .la-sun-dim__fx-ray-6, .la-sun-dim .la-sun-dim__fx-ray-7 { animation: none !important; } }
`

export function SunDimIcon({ size = 24, animate, className, ...props }: SunDimIconProps) {
  const id = `la-sun-dim-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-sun-dim${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-knob`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-sun-dim__notch" d="M12 5.5v5" stroke="#000" strokeWidth={2.2} />
        </mask>
      </defs>
      <circle className="la-sun-dim__disc" cx="12" cy="12" r="4" />
      <g mask={`url(#${id}-knob)`}>
        <circle className="la-sun-dim__fx-knob" cx="12" cy="12" r="5.3" fill="currentColor" stroke="none" />
      </g>
      <g className="la-sun-dim__rays">
        <path d="M12 4h.01" />
        <path d="M20 12h.01" />
        <path d="M12 20h.01" />
        <path d="M4 12h.01" />
        <path d="M17.657 6.343h.01" />
        <path d="M17.657 17.657h.01" />
        <path d="M6.343 17.657h.01" />
        <path d="M6.343 6.343h.01" />
      </g>
      <path className="la-sun-dim__fx-ray-0" pathLength={5} d="M12 1v5" />
      <g transform="rotate(45 12 12)"><path className="la-sun-dim__fx-ray-1" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(90 12 12)"><path className="la-sun-dim__fx-ray-2" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(135 12 12)"><path className="la-sun-dim__fx-ray-3" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(180 12 12)"><path className="la-sun-dim__fx-ray-4" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(225 12 12)"><path className="la-sun-dim__fx-ray-5" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(270 12 12)"><path className="la-sun-dim__fx-ray-6" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(315 12 12)"><path className="la-sun-dim__fx-ray-7" pathLength={5} d="M12 1v5" /></g>
    </svg>
  )
}

export default SunDimIcon
