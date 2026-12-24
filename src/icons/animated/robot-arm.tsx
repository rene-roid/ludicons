import { type SVGProps } from 'react'

export interface RobotArmIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// At work: the arm swings down and reaches out with its claw open, the claw closes on what is there, and the arm
// draws it in and swings back up to rest.
const css = `
.la-robot-arm .la-robot-arm__arm { transform-box: view-box; transform-origin: 6px 7px; }
.la-robot-arm .la-robot-arm__jaw-up, .la-robot-arm .la-robot-arm__fx-jaw-low { transform-box: view-box; transform-origin: 14px 7px; }
.la-robot-arm .la-robot-arm__fx-boom, .la-robot-arm .la-robot-arm__fx-jaw-low { opacity: 0; }
.la-robot-arm:hover .la-robot-arm__arm, .la-robot-arm.la-on .la-robot-arm__arm { animation: la-robot-arm-arm 1.05s both; }
.la-robot-arm:hover .la-robot-arm__reach, .la-robot-arm.la-on .la-robot-arm__reach { animation: la-robot-arm-reach 1.05s both; }
.la-robot-arm:hover .la-robot-arm__jaw-up, .la-robot-arm.la-on .la-robot-arm__jaw-up { animation: la-robot-arm-jaw-up 1.05s both; }
.la-robot-arm:hover .la-robot-arm__fx-jaw-low, .la-robot-arm.la-on .la-robot-arm__fx-jaw-low { animation: la-robot-arm-fx-jaw-low 1.05s both; }
.la-robot-arm:hover .la-robot-arm__low, .la-robot-arm.la-on .la-robot-arm__low { animation: la-robot-arm-low 1.05s both; }
.la-robot-arm:hover .la-robot-arm__fx-boom, .la-robot-arm.la-on .la-robot-arm__fx-boom { animation: la-robot-arm-fx-boom 1.05s both; }
@keyframes la-robot-arm-arm {
  0%, 2.86% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  31.43%, 47.62% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-robot-arm-reach {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  32.38%, 46.67% { transform: translateX(3.4px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-robot-arm-jaw-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 33.33% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42.86%, 53.33% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-robot-arm-fx-jaw-low {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 33.33% { opacity: 1; transform: rotate(22deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42.86%, 53.33% { opacity: 1; transform: rotate(-12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; transform: none; }
}
@keyframes la-robot-arm-low {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 1; }
}
@keyframes la-robot-arm-fx-boom {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-robot-arm .la-robot-arm__arm, .la-robot-arm .la-robot-arm__reach, .la-robot-arm .la-robot-arm__jaw-up, .la-robot-arm .la-robot-arm__fx-jaw-low, .la-robot-arm .la-robot-arm__low, .la-robot-arm .la-robot-arm__fx-boom { animation: none !important; } }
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
      <g className="la-robot-arm__arm">
        <path className="la-robot-arm__fx-boom" d="M14 7H8" />
        <g className="la-robot-arm__reach">
          <path className="la-robot-arm__fx-boom" d="M14 7H8.5" />
          <path className="la-robot-arm__jaw-up" d="m14 7 1.75-3.767a.5.5 0 0 1 .662-.172L20 5.005" />
          <path className="la-robot-arm__fx-jaw-low" d="m20 8.998-3.588 1.944a.5.5 0 0 1-.662-.172L14 7" />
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
