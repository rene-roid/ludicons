import type { SVGProps } from 'react'

export interface PersonWheelchairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the move: the arm reaches back to the wheel and pushes it, twice; the wheel spins and the chair rolls
// forward with each push, then eases back to its place.
const css = `
.la-person-wheelchair .la-person-wheelchair__arm { transform-box: view-box; transform-origin: 9px 11px; }
.la-person-wheelchair:hover .la-person-wheelchair__chair, .la-person-wheelchair.la-on .la-person-wheelchair__chair { animation: la-person-wheelchair-chair 1.05s both; }
.la-person-wheelchair:hover .la-person-wheelchair__wheel, .la-person-wheelchair.la-on .la-person-wheelchair__wheel { animation: la-person-wheelchair-wheel 1.05s both; }
.la-person-wheelchair:hover .la-person-wheelchair__arm, .la-person-wheelchair.la-on .la-person-wheelchair__arm { animation: la-person-wheelchair-arm 1.05s both; }
@keyframes la-person-wheelchair-chair {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.19% { transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.286% { transform: translate(1px, 0px); animation-timing-function: linear; }
  42.857% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.857% { transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-person-wheelchair-wheel {
  0% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.19% { stroke-dasharray: 0.55 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.571% { stroke-dasharray: 0.3 0.25; stroke-dashoffset: 0.4; animation-timing-function: linear; }
  47.619% { stroke-dasharray: 0.3 0.25; stroke-dashoffset: 1.15; animation-timing-function: linear; }
  62.857% { stroke-dasharray: 0.3 0.25; stroke-dashoffset: 1.85; animation-timing-function: linear; }
  72.381% { stroke-dasharray: 0.3 0.25; stroke-dashoffset: 2.2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.238% { stroke-dasharray: 0.55 0; stroke-dashoffset: 2.75; animation-timing-function: steps(1, end); }
  95.333%, 100% { stroke-dasharray: 1.05 1; stroke-dashoffset: 0; }
}
@keyframes la-person-wheelchair-arm {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.19% { transform: rotate(125deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.381% { transform: rotate(10deg); animation-timing-function: linear; }
  35.238% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.619% { transform: rotate(125deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.762%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-wheelchair .la-person-wheelchair__chair, .la-person-wheelchair .la-person-wheelchair__wheel, .la-person-wheelchair .la-person-wheelchair__arm { animation: none !important; } }
`

export function PersonWheelchairIcon({ size = 24, animate, className, ...props }: PersonWheelchairIconProps) {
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
      className={`la-person-wheelchair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-wheelchair__chair">
        <path className="la-person-wheelchair__wheel" d="M5 13a5 5 0 0 0 8 6" pathLength={1} />
        <path className="la-person-wheelchair__arm" d="M9 11h4" />
        <path d="M9 8v6a1 1 0 0 0 1 1h5.256a1 1 0 0 1 .958.713l1.072 3.574a1 1 0 0 0 .958.713H19" />
        <circle cx="9" cy="4" r="1" fill="currentColor" />
      </g>
    </svg>
  )
}

export default PersonWheelchairIcon
