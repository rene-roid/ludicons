import { type SVGProps } from 'react'

export interface ShieldXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck out: the X is wiped off, then a blade slashes across the shield from the right and again from the left,
// each pass drawing one stroke of the X as it goes through.
const css = `
.la-shield-x .la-shield-x__fx-blade-a { opacity: 0; }
.la-shield-x .la-shield-x__fx-blade-b { opacity: 0; }
.la-shield-x:hover .la-shield-x__guard, .la-shield-x.la-on .la-shield-x__guard { animation: la-shield-x-guard 0.95s both; }
.la-shield-x:hover .la-shield-x__mark-a, .la-shield-x.la-on .la-shield-x__mark-a { animation: la-shield-x-mark-a 0.95s both; }
.la-shield-x:hover .la-shield-x__mark-b, .la-shield-x.la-on .la-shield-x__mark-b { animation: la-shield-x-mark-b 0.95s both; }
.la-shield-x:hover .la-shield-x__fx-blade-a, .la-shield-x.la-on .la-shield-x__fx-blade-a { animation: la-shield-x-fx-blade-a 0.95s both; }
.la-shield-x:hover .la-shield-x__fx-blade-b, .la-shield-x.la-on .la-shield-x__fx-blade-b { animation: la-shield-x-fx-blade-b 0.95s both; }
@keyframes la-shield-x-guard {
  0%, 24.74% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  30.53% { transform: translate(-.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.11%, 52.11% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  57.89% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.21%, 100% { transform: none; }
}
@keyframes la-shield-x-mark-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: steps(1, end); }
  13.16% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  22.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: linear; }
  31.05%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-x-mark-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.8; animation-timing-function: steps(1, end); }
  13.16% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  48.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: linear; }
  57.37%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-x-fx-blade-a {
  0% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: 0.6; animation-timing-function: steps(1, end); }
  13.68% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0.6; animation-timing-function: linear; }
  40% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  40.53%, 100% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: -1.05; }
}
@keyframes la-shield-x-fx-blade-b {
  0% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: 0.6; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0.6; animation-timing-function: linear; }
  66.32% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -1.05; animation-timing-function: steps(1, end); }
  66.84%, 100% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-x .la-shield-x__guard, .la-shield-x .la-shield-x__mark-a, .la-shield-x .la-shield-x__mark-b, .la-shield-x .la-shield-x__fx-blade-a, .la-shield-x .la-shield-x__fx-blade-b { animation: none !important; } }
`

export function ShieldXIcon({ size = 24, animate, className, ...props }: ShieldXIconProps) {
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
      className={`la-shield-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-x__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-x__mark-a" pathLength={1} d="m14.5 9.5-5 5" />
        <path className="la-shield-x__mark-b" pathLength={1} d="m9.5 9.5 5 5" />
      </g>
      <path className="la-shield-x__fx-blade-a" pathLength={1} d="M21.8 2.2 2.2 21.8" />
      <path className="la-shield-x__fx-blade-b" pathLength={1} d="m2.2 2.2 19.6 19.6" />
    </svg>
  )
}

export default ShieldXIcon
