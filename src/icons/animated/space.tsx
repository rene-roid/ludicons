import { type SVGProps } from 'react'

export interface SpaceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two letters are typed too close together; the space bar is hit hard, sinks and lights up, and the thump throws them
// apart, one to each end of it, with a proper space in between. Then they are deleted and the key comes back up.
const css = `
.la-space .la-space__fx-a, .la-space .la-space__fx-b, .la-space .la-space__fx-key { opacity: 0; }
.la-space:hover .la-space__key, .la-space.la-on .la-space__key { animation: la-space-key 1.12s both; }
.la-space:hover .la-space__fx-key, .la-space.la-on .la-space__fx-key { animation: la-space-prop-key 1.12s both; }
.la-space:hover .la-space__fx-a, .la-space.la-on .la-space__fx-a { animation: la-space-prop-a 1.12s both; }
.la-space:hover .la-space__fx-b, .la-space.la-on .la-space__fx-b { animation: la-space-prop-b 1.12s both; }
@keyframes la-space-key {
  0% { transform: none; animation-timing-function: linear; }
  24.11% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.36% { transform: translateY(2.6px); animation-timing-function: linear; }
  41.96% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.14%, 100% { transform: none; }
}
@keyframes la-space-prop-key {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.46% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-space-prop-a {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  4.46%, 30.36% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  32.81% { opacity: 1; transform: translate(-1.45px, -0.92px); animation-timing-function: linear; }
  35.27% { opacity: 1; transform: translate(-2.54px, -1.57px); animation-timing-function: linear; }
  37.72% { opacity: 1; transform: translate(-3.33px, -1.97px); animation-timing-function: linear; }
  40.18% { opacity: 1; transform: translate(-3.85px, -2.1px); animation-timing-function: linear; }
  42.63% { opacity: 1; transform: translate(-4.17px, -1.97px); animation-timing-function: linear; }
  45.09% { opacity: 1; transform: translate(-4.33px, -1.57px); animation-timing-function: linear; }
  47.54% { opacity: 1; transform: translate(-4.39px, -0.92px); animation-timing-function: linear; }
  50% { opacity: 1; transform: translate(-4.4px, 0px); animation-timing-function: linear; }
  85.71% { opacity: 1; transform: translate(-4.4px, 0px); animation-timing-function: steps(1, end); }
  85.8%, 100% { opacity: 0; transform: translate(-4.4px, 0px); }
}
@keyframes la-space-prop-b {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  13.39%, 30.36% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  32.81% { opacity: 1; transform: translate(1.39px, -0.92px); animation-timing-function: linear; }
  35.27% { opacity: 1; transform: translate(2.43px, -1.57px); animation-timing-function: linear; }
  37.72% { opacity: 1; transform: translate(3.17px, -1.97px); animation-timing-function: linear; }
  40.18% { opacity: 1; transform: translate(3.68px, -2.1px); animation-timing-function: linear; }
  42.63% { opacity: 1; transform: translate(3.98px, -1.97px); animation-timing-function: linear; }
  45.09% { opacity: 1; transform: translate(4.13px, -1.57px); animation-timing-function: linear; }
  47.54% { opacity: 1; transform: translate(4.19px, -0.92px); animation-timing-function: linear; }
  50% { opacity: 1; transform: translate(4.2px, 0px); animation-timing-function: linear; }
  78.57% { opacity: 1; transform: translate(4.2px, 0px); animation-timing-function: steps(1, end); }
  78.66%, 100% { opacity: 0; transform: translate(4.2px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-space .la-space__key, .la-space .la-space__fx-key, .la-space .la-space__fx-a, .la-space .la-space__fx-b { animation: none !important; } }
`

export function SpaceIcon({ size = 24, animate, className, ...props }: SpaceIconProps) {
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
      className={`la-space${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-space__key">
        <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
        <path className="la-space__fx-key" fill="currentColor" d="M22 16.4V18c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1.6z" />
      </g>
      <path className="la-space__fx-a" d="m6.4 12.6 2.5-7.8 2.5 7.8M7.2 10.2h3.4" />
      <path className="la-space__fx-b" d="M13.8 4.8h1.8a1.9 1.9 0 0 1 0 3.8h-1.8zM13.8 8.6h2.2a2 2 0 0 1 0 4h-2.2z" />
    </svg>
  )
}

export default SpaceIcon
