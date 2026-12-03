import type { SVGProps } from 'react'

export interface Axis3dIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Into the depth: the z-axis ticks are runway lights. The frame braces, then the ticks streak two steps
// away from the origin, stretching as they rush; each step the far tick shrinks into the distance and a new one buds out of the
// corner. On the last step they brake, sliding a hair past their places and settling back.
const css = `
.la-axis-3d .la-axis-3d__frame, .la-axis-3d .la-axis-3d__z2, .la-axis-3d .la-axis-3d__z3 { transform-box: fill-box; transform-origin: center; }
.la-axis-3d .la-axis-3d__z1 { transform-box: view-box; transform-origin: 4.3px 19.7px; }
.la-axis-3d:hover .la-axis-3d__frame, .la-axis-3d.la-on .la-axis-3d__frame { animation: la-axis-3d-brace 1s both; }
.la-axis-3d:hover .la-axis-3d__z1, .la-axis-3d.la-on .la-axis-3d__z1 { animation: la-axis-3d-z1 1s both; }
.la-axis-3d:hover .la-axis-3d__z2, .la-axis-3d.la-on .la-axis-3d__z2 { animation: la-axis-3d-z2 1s both; }
.la-axis-3d:hover .la-axis-3d__z3, .la-axis-3d.la-on .la-axis-3d__z3 { animation: la-axis-3d-z3 1s both; }
@keyframes la-axis-3d-brace {
  0% { transform: none; animation-timing-function: ease-out; }
  9% { transform: translate(-.8px, .8px); animation-timing-function: ease-in-out; }
  22%, 57% { transform: none; animation-timing-function: ease-out; }
  64% { transform: translate(.5px, -.5px); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@keyframes la-axis-3d-z1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translate(-.3px, .3px) rotate(-45deg) scaleX(0.8) rotate(45deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  19% { transform: translate(2.2px, -2.2px) rotate(-45deg) scaleX(1.7) rotate(45deg); animation-timing-function: cubic-bezier(.1, .3, .5, 1); }
  28% { transform: translate(4.6px, -4.6px) rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: steps(1, end); }
  28.5% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48% { transform: translate(2.2px, -2.2px) rotate(-45deg) scaleX(1.7) rotate(45deg); animation-timing-function: cubic-bezier(.1, .3, .5, 1); }
  57% { transform: translate(4.6px, -4.6px) rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: steps(1, end); }
  57.5% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { transform: scale(1.18); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-axis-3d-z2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translate(-.3px, .3px) rotate(-45deg) scaleX(0.8) rotate(45deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  19% { transform: translate(2.2px, -2.2px) rotate(-45deg) scaleX(1.7) rotate(45deg); animation-timing-function: cubic-bezier(.1, .3, .5, 1); }
  28% { transform: translate(4.5px, -4.5px) rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: steps(1, end); }
  28.5%, 39% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48% { transform: translate(2.2px, -2.2px) rotate(-45deg) scaleX(1.7) rotate(45deg); animation-timing-function: cubic-bezier(.1, .3, .5, 1); }
  57% { transform: translate(4.5px, -4.5px) rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: steps(1, end); }
  57.5% { transform: none; animation-timing-function: ease-out; }
  66% { transform: translate(.6px, -.6px); animation-timing-function: ease-in-out; }
  76% { transform: translate(-.2px, .2px); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-axis-3d-z3 {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  9% { transform: translate(-.3px, .3px) rotate(-45deg) scaleX(0.8) rotate(45deg) scale(1); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  19% { transform: translate(2.2px, -2.2px) rotate(-45deg) scaleX(1.5) rotate(45deg) scale(.7); opacity: .8; animation-timing-function: cubic-bezier(.1, .3, .5, 1); }
  28% { transform: translate(4.5px, -4.5px) rotate(-45deg) scaleX(1) rotate(45deg) scale(.25); opacity: 0; animation-timing-function: steps(1, end); }
  28.5%, 39% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48% { transform: translate(2.2px, -2.2px) rotate(-45deg) scaleX(1.5) rotate(45deg) scale(.7); opacity: .8; animation-timing-function: cubic-bezier(.1, .3, .5, 1); }
  57% { transform: translate(4.5px, -4.5px) rotate(-45deg) scaleX(1) rotate(45deg) scale(.25); opacity: 0; animation-timing-function: steps(1, end); }
  57.5% { transform: none; opacity: 1; animation-timing-function: ease-out; }
  66% { transform: translate(.6px, -.6px); animation-timing-function: ease-in-out; }
  76% { transform: translate(-.2px, .2px); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; opacity: 1; }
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
