import type { SVGProps } from 'react'

export interface TrainFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full speed at night: the headlights flicker on and flare, the rails stretch out ahead and the sleepers stream in under the
// train, which rides over the rail joints with small hops; then it slows and the lights go out.
const css = `
.la-train-front { overflow: visible; }
.la-train-front .la-train-front__fx-lamp, .la-train-front .la-train-front__fx-rail, .la-train-front .la-train-front__fx-tie0, .la-train-front .la-train-front__fx-tie1, .la-train-front .la-train-front__fx-tie2 { opacity: 0; }
.la-train-front .la-train-front__fx-lamp { transform-box: fill-box; transform-origin: center; }
.la-train-front .la-train-front__fx-tie0 { transform-box: view-box; transform-origin: 0 0; }
.la-train-front .la-train-front__fx-tie1 { transform-box: view-box; transform-origin: 0 0; }
.la-train-front .la-train-front__fx-tie2 { transform-box: view-box; transform-origin: 0 0; }
.la-train-front:hover .la-train-front__body, .la-train-front.la-on .la-train-front__body { animation: la-train-front-ride 1.3s both; }
.la-train-front:hover .la-train-front__fx-lamp, .la-train-front.la-on .la-train-front__fx-lamp { animation: la-train-front-lamp 1.3s both, la-train-front-flare 1.3s both; }
.la-train-front:hover .la-train-front__fx-rail, .la-train-front.la-on .la-train-front__fx-rail { animation: la-train-front-rail-on 1.3s both, la-train-front-lay 1.3s both; }
.la-train-front:hover .la-train-front__fx-tie0, .la-train-front.la-on .la-train-front__fx-tie0 { animation: la-train-front-ties0 1.3s both, la-train-front-run0 1.3s both; }
.la-train-front:hover .la-train-front__fx-tie1, .la-train-front.la-on .la-train-front__fx-tie1 { animation: la-train-front-ties1 1.3s both, la-train-front-run1 1.3s both; }
.la-train-front:hover .la-train-front__fx-tie2, .la-train-front.la-on .la-train-front__fx-tie2 { animation: la-train-front-ties2 1.3s both, la-train-front-run2 1.3s both; }
@keyframes la-train-front-ride {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-train-front-lamp {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  18% { opacity: 1; animation-timing-function: steps(1, end); }
  88% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-train-front-flare {
  0%, 18% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  26%, 80% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88%, 100% { transform: scale(.7); }
}
@keyframes la-train-front-rail-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-train-front-lay {
  0%, 8% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  20%, 80% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.05; }
}
@keyframes la-train-front-ties0 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  31.5% { opacity: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; animation-timing-function: steps(1, end); }
  49.5% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  67.5% { opacity: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; animation-timing-function: steps(1, end); }
  85.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-train-front-run0 {
  0%, 14% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  16.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  19.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  22.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  25.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  28.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  31.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  32% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  34.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  37.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  40.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  43.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  46.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  49.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  50% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  52.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  55.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  58.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  61.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  64.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  67.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  68% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  70.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  73.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  76.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  79.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  82.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  85.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  100% { transform: translate(12px, 20px) scale(0.58); }
}
@keyframes la-train-front-ties1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  37.5% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  55.5% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; animation-timing-function: steps(1, end); }
  73.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-train-front-run1 {
  0%, 20% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  22.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  25.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  28.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  31.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  34.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  37.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  38% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  40.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  43.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  46.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  49.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  52.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  55.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  56% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  58.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  61.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  64.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  67.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  70.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  73.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  100% { transform: translate(12px, 20px) scale(0.58); }
}
@keyframes la-train-front-ties2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; animation-timing-function: steps(1, end); }
  43.5% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  61.5% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  79.5% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-train-front-run2 {
  0%, 26% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  28.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  31.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  34.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  37.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  40.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  43.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  44% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  46.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  49.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  52.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  55.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  58.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  61.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  62% { transform: translate(12px, 28.2px) scale(1.27); animation-timing-function: linear; }
  64.9% { transform: translate(12px, 26.01px) scale(1.08); animation-timing-function: linear; }
  67.8% { transform: translate(12px, 24.12px) scale(0.93); animation-timing-function: linear; }
  70.8% { transform: translate(12px, 22.52px) scale(0.79); animation-timing-function: linear; }
  73.7% { transform: translate(12px, 21.27px) scale(0.69); animation-timing-function: linear; }
  76.6% { transform: translate(12px, 20.39px) scale(0.62); animation-timing-function: linear; }
  79.5% { transform: translate(12px, 20px) scale(0.58); animation-timing-function: steps(1, end); }
  100% { transform: translate(12px, 20px) scale(0.58); }
}
@media (prefers-reduced-motion: reduce) { .la-train-front .la-train-front__body, .la-train-front .la-train-front__fx-lamp, .la-train-front .la-train-front__fx-rail, .la-train-front .la-train-front__fx-tie0, .la-train-front .la-train-front__fx-tie1, .la-train-front .la-train-front__fx-tie2 { animation: none !important; } }
`

export function TrainFrontIcon({ size = 24, animate, className, ...props }: TrainFrontIconProps) {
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
      className={`la-train-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-train-front__body">
        <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
        <path d="m9 15-1-1" />
        <path d="m15 15 1-1" />
        <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
        <circle className="la-train-front__fx-lamp" cx="8.5" cy="14.5" r="2.2" fill="currentColor" stroke="none" />
        <circle className="la-train-front__fx-lamp" cx="15.5" cy="14.5" r="2.2" fill="currentColor" stroke="none" />
      </g>
      <path d="m8 19-2 3" />
      <path d="m16 19 2 3" />
      <path className="la-train-front__fx-rail" pathLength={1} d="M6 22 2 28" />
      <path className="la-train-front__fx-rail" pathLength={1} d="M18 22l4 6" />
      <path className="la-train-front__fx-tie0" d="M-6.5 0h13" />
      <path className="la-train-front__fx-tie1" d="M-6.5 0h13" />
      <path className="la-train-front__fx-tie2" d="M-6.5 0h13" />
    </svg>
  )
}

export default TrainFrontIcon
