import type { SVGProps } from 'react'

export interface RobotArmIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pick and toss: a ball rolls in along the floor, the arm swings down and reaches out with its claw open, clamps
// the ball, lifts it up, winds back and flings it away over the top, then swings back to rest.
const css = `
.la-robot-arm { overflow: visible; }
.la-robot-arm .la-robot-arm__fx-ball, .la-robot-arm .la-robot-arm__fx-boom, .la-robot-arm .la-robot-arm__fx-jaw-low, .la-robot-arm .la-robot-arm__fx-held { opacity: 0; }
.la-robot-arm .la-robot-arm__arm { transform-box: view-box; transform-origin: 6px 7px; }
.la-robot-arm .la-robot-arm__jaw-up { transform-box: view-box; transform-origin: 14px 7px; }
.la-robot-arm .la-robot-arm__fx-jaw-low { transform-box: view-box; transform-origin: 14px 7px; }
.la-robot-arm .la-robot-arm__fx-ball { transform-box: view-box; transform-origin: 19.3px 7px; }
.la-robot-arm:hover .la-robot-arm__arm, .la-robot-arm.la-on .la-robot-arm__arm { animation: la-robot-arm-arm 1.4s both; }
.la-robot-arm:hover .la-robot-arm__reach, .la-robot-arm.la-on .la-robot-arm__reach { animation: la-robot-arm-reach 1.4s both; }
.la-robot-arm:hover .la-robot-arm__jaw-up, .la-robot-arm.la-on .la-robot-arm__jaw-up { animation: la-robot-arm-jaw-up 1.4s both; }
.la-robot-arm:hover .la-robot-arm__fx-jaw-low, .la-robot-arm.la-on .la-robot-arm__fx-jaw-low { animation: la-robot-arm-jaw-low 1.4s both; }
.la-robot-arm:hover .la-robot-arm__low, .la-robot-arm.la-on .la-robot-arm__low { animation: la-robot-arm-low 1.4s both; }
.la-robot-arm:hover .la-robot-arm__fx-boom, .la-robot-arm.la-on .la-robot-arm__fx-boom { animation: la-robot-arm-boom 1.4s both; }
.la-robot-arm:hover .la-robot-arm__fx-held, .la-robot-arm.la-on .la-robot-arm__fx-held { animation: la-robot-arm-held 1.4s both; }
.la-robot-arm:hover .la-robot-arm__fx-ball, .la-robot-arm.la-on .la-robot-arm__fx-ball { animation: la-robot-arm-ball 1.4s both; }
@keyframes la-robot-arm-arm {
  0% { transform: rotate(0deg); }
  6% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: rotate(42deg); }
  31% { transform: rotate(42deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  48% { transform: rotate(0deg); }
  54% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  68% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(0, .6, .3, 1); }
  73% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}
@keyframes la-robot-arm-reach {
  0% { transform: translateX(0px); }
  8% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translateX(5.7px); }
  31% { transform: translateX(5.7px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46% { transform: translateX(0px); }
  100% { transform: translateX(0px); }
}
@keyframes la-robot-arm-jaw-up {
  0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: rotate(-24deg); }
  24% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { transform: rotate(-11deg); }
  67% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}
@keyframes la-robot-arm-jaw-low {
  0% { opacity: 0; transform: rotate(0deg); animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; transform: rotate(24deg); }
  24% { opacity: 1; transform: rotate(24deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: rotate(11deg); }
  67% { opacity: 1; transform: rotate(11deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: rotate(0deg); animation-timing-function: steps(1, end); }
  97% { opacity: 0; transform: rotate(0deg); }
  100% { opacity: 0; transform: rotate(0deg); }
}
@keyframes la-robot-arm-low {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  97% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-robot-arm-boom {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  97% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-robot-arm-held {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29% { opacity: 1; animation-timing-function: steps(1, end); }
  68% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-robot-arm-ball {
  0% { opacity: 0; transform: translate(8.82px, 12.71px) scale(.3); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translate(8.82px, 12.71px) scale(.3); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  20% { opacity: 1; transform: translate(0.82px, 12.71px); animation-timing-function: steps(1, end); }
  29% { opacity: 0; transform: translate(-0.20px, -2.31px); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: translate(-0.20px, -2.31px); animation-timing-function: cubic-bezier(.2, .5, .6, 1); }
  82% { opacity: 1; transform: translate(6px, -11px) scale(.35); animation-timing-function: steps(1, end); }
  82.1% { opacity: 0; transform: translate(6px, -11px) scale(.35); }
  100% { opacity: 0; transform: translate(6px, -11px) scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-robot-arm .la-robot-arm__arm, .la-robot-arm .la-robot-arm__reach, .la-robot-arm .la-robot-arm__jaw-up, .la-robot-arm .la-robot-arm__fx-jaw-low, .la-robot-arm .la-robot-arm__low, .la-robot-arm .la-robot-arm__fx-boom, .la-robot-arm .la-robot-arm__fx-held, .la-robot-arm .la-robot-arm__fx-ball { animation: none !important; } }
`

export function RobotArmIcon({ size = 24, animate, className, ...props }: RobotArmIconProps) {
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
      className={`la-robot-arm${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 21 7.5 8.322" />
      <circle className="la-robot-arm__fx-ball" cx="19.3" cy="7" r="2.1" fill="currentColor" stroke="none" />
      <g className="la-robot-arm__arm">
        <path className="la-robot-arm__fx-boom" d="M14 7H8" />
        <g className="la-robot-arm__reach">
          <path className="la-robot-arm__fx-boom" d="M14 7H8.5" />
          <path className="la-robot-arm__jaw-up" d="m14 7 1.75-3.767a.5.5 0 0 1 .662-.172L20 5.005" />
          <path className="la-robot-arm__fx-jaw-low" d="m20 8.998-3.588 1.944a.5.5 0 0 1-.662-.172L14 7" />
          <circle className="la-robot-arm__fx-held" cx="19.3" cy="7" r="2.1" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path className="la-robot-arm__low" d="m20 8.998-3.588 1.944a.5.5 0 0 1-.662-.172L14 7H8" />
      <path d="M3.486 21h10" />
      <path d="M5 21V8.732" />
      <circle cx="6" cy="7" r="2" />
    </svg>
  )
}

export default RobotArmIcon
