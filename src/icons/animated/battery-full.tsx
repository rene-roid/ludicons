import type { SVGProps } from 'react'

export interface BatteryFullIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged up: the three bars drain away from the right, the cell sits empty a beat, then power comes in at
// the terminal and the bars charge back up one by one from the left, each shooting past full and settling, and
// the last one makes the whole battery jump.
const css = `
.la-battery-full__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-full__nub { transform-box: fill-box; transform-origin: center; }
.la-battery-full__bar-0, .la-battery-full__bar-1, .la-battery-full__bar-2 { transform-box: fill-box; transform-origin: 50% 100%; }
.la-battery-full:hover .la-battery-full__cell, .la-battery-full.la-on .la-battery-full__cell { animation: la-battery-full-jolt 1.15s ease-in-out both; }
.la-battery-full:hover .la-battery-full__nub, .la-battery-full.la-on .la-battery-full__nub { animation: la-battery-full-spark 1.15s ease-in-out both; }
.la-battery-full:hover .la-battery-full__bar-0, .la-battery-full.la-on .la-battery-full__bar-0 { animation: la-battery-full-bar-0 1.15s both; }
.la-battery-full:hover .la-battery-full__bar-1, .la-battery-full.la-on .la-battery-full__bar-1 { animation: la-battery-full-bar-1 1.15s both; }
.la-battery-full:hover .la-battery-full__bar-2, .la-battery-full.la-on .la-battery-full__bar-2 { animation: la-battery-full-bar-2 1.15s both; }
@keyframes la-battery-full-jolt {
  0% { transform: none; }
  42.5% { transform: none; }
  45.5% { transform: translateY(-0.7px); }
  49% { transform: translateY(0.35px); }
  52.5% { transform: translateY(-0.15px); }
  56% { transform: none; }
  53.5% { transform: none; }
  56.5% { transform: translateY(-0.84px); }
  60% { transform: translateY(0.42px); }
  63.5% { transform: translateY(-0.18px); }
  67% { transform: none; }
  64.5% { transform: none; }
  67.5% { transform: translateY(-1.4px); }
  71% { transform: translateY(0.7px); }
  74.5% { transform: translateY(-0.3px); }
  78% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-full-spark {
  0% { transform: none; }
  31.5% { transform: none; }
  34.5% { transform: scaleY(1.5); }
  39% { transform: scaleY(0.85); }
  43% { transform: none; }
  100% { transform: none; }
}
@keyframes la-battery-full-bar-0 {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  13%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  43% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  58%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-battery-full-bar-1 {
  0%, 2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  11%, 45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  69%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-battery-full-bar-2 {
  0%, 0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  9%, 56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.3, .8, .4, 1); }
  65% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(1.3); animation-timing-function: ease-in-out; }
  73% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scaleY(.88); animation-timing-function: ease-in-out; }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-full .la-battery-full__cell, .la-battery-full .la-battery-full__nub, .la-battery-full .la-battery-full__bar-0, .la-battery-full .la-battery-full__bar-1, .la-battery-full .la-battery-full__bar-2 { animation: none !important; } }
`

export function BatteryFullIcon({ size = 24, animate, className, ...props }: BatteryFullIconProps) {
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
      className={`la-battery-full${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-full__cell">
        <path className="la-battery-full__bar-1" pathLength={1} d="M10 10v4" />
        <path className="la-battery-full__bar-2" pathLength={1} d="M14 10v4" />
        <path className="la-battery-full__nub" d="M22 14v-4" />
        <path className="la-battery-full__bar-0" pathLength={1} d="M6 10v4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default BatteryFullIcon
