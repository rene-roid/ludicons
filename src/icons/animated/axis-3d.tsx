import type { SVGProps } from 'react'

export interface Axis3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jack-in-the-box: the z-axis ticks are a spring. They are pushed down into the corner, bunching up and
// straining while the frame braces, then the spring is let go: the ticks sproing out along the axis past
// their places (the far one a beat behind), the frame kicks back, and they ease back into
// their places.
const css = `
.la-axis-3d .la-axis-3d__frame, .la-axis-3d .la-axis-3d__z1, .la-axis-3d .la-axis-3d__z2, .la-axis-3d .la-axis-3d__z3 { transform-box: fill-box; transform-origin: center; }
.la-axis-3d:hover .la-axis-3d__frame, .la-axis-3d.la-on .la-axis-3d__frame { animation: la-axis-3d-brace 1.15s both; }
.la-axis-3d:hover .la-axis-3d__z1, .la-axis-3d.la-on .la-axis-3d__z1 { animation: la-axis-3d-z1 1.15s both; }
.la-axis-3d:hover .la-axis-3d__z2, .la-axis-3d.la-on .la-axis-3d__z2 { animation: la-axis-3d-z2 1.15s .015s both; }
.la-axis-3d:hover .la-axis-3d__z3, .la-axis-3d.la-on .la-axis-3d__z3 { animation: la-axis-3d-z3 1.15s .035s both; }
@keyframes la-axis-3d-brace {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 29% { transform: translate(-.4px, .4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translate(-.9px, .9px); animation-timing-function: ease-out; }
  50%, 100% { transform: none; }
}
@keyframes la-axis-3d-z1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translate(-0.27px, 0.27px) rotate(-45deg) scaleX(0.618) rotate(45deg); animation-timing-function: linear; }
  23% { transform: translate(-0.26px, 0.26px) rotate(-45deg) scaleX(0.639) rotate(45deg); animation-timing-function: linear; }
  26% { transform: translate(-0.28px, 0.28px) rotate(-45deg) scaleX(0.609) rotate(45deg); animation-timing-function: linear; }
  29% { transform: translate(-0.26px, 0.26px) rotate(-45deg) scaleX(0.626) rotate(45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translate(0.18px, -0.18px) rotate(-45deg) scaleX(1.255) rotate(45deg); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@keyframes la-axis-3d-z2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translate(-2.59px, 2.59px) rotate(-45deg) scaleX(0.618) rotate(45deg); animation-timing-function: linear; }
  23% { transform: translate(-2.44px, 2.44px) rotate(-45deg) scaleX(0.639) rotate(45deg); animation-timing-function: linear; }
  26% { transform: translate(-2.64px, 2.64px) rotate(-45deg) scaleX(0.609) rotate(45deg); animation-timing-function: linear; }
  29% { transform: translate(-2.53px, 2.53px) rotate(-45deg) scaleX(0.626) rotate(45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translate(1.73px, -1.73px) rotate(-45deg) scaleX(1.255) rotate(45deg); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@keyframes la-axis-3d-z3 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: translate(-4.61px, 4.61px) rotate(-45deg) scaleX(0.618) rotate(45deg); animation-timing-function: linear; }
  23% { transform: translate(-4.36px, 4.36px) rotate(-45deg) scaleX(0.639) rotate(45deg); animation-timing-function: linear; }
  26% { transform: translate(-4.71px, 4.71px) rotate(-45deg) scaleX(0.609) rotate(45deg); animation-timing-function: linear; }
  29% { transform: translate(-4.51px, 4.51px) rotate(-45deg) scaleX(0.626) rotate(45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translate(3.08px, -3.08px) rotate(-45deg) scaleX(1.255) rotate(45deg); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-axis-3d .la-axis-3d__frame, .la-axis-3d .la-axis-3d__z1, .la-axis-3d .la-axis-3d__z2, .la-axis-3d .la-axis-3d__z3 { animation: none !important; } }
`

export function Axis3dIcon({ size = 24, animate, className, ...props }: Axis3dIconProps) {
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
      className={`la-axis-3d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-axis-3d__z3" d="M13.5 10.5 15 9" />
      <path className="la-axis-3d__frame" d="M4 4v15a1 1 0 0 0 1 1h15" />
      <path className="la-axis-3d__z1" d="M4.293 19.707 6 18" />
      <path className="la-axis-3d__z2" d="m9 15 1.5-1.5" />
    </svg>
  )
}

export default Axis3dIcon
