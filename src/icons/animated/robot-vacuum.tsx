import type { SVGProps } from 'react'

export interface RobotVacuumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crumb patrol: crumbs turn up in the corners, and the robot turns its nose to one after another, gobbles it up with a
// blink of its light, and swings back home when the floor is clean.
const css = `
.la-robot-vacuum { overflow: visible; }
.la-robot-vacuum .la-robot-vacuum__robot { transform-box: view-box; transform-origin: 12px 12px; }
.la-robot-vacuum .la-robot-vacuum__fx-light { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-robot-vacuum .la-robot-vacuum__fx-crumb-1 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-robot-vacuum .la-robot-vacuum__fx-crumb-2 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-robot-vacuum .la-robot-vacuum__fx-crumb-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-robot-vacuum:hover .la-robot-vacuum__robot, .la-robot-vacuum.la-on .la-robot-vacuum__robot { animation: la-robot-vacuum-robot 1.3s both; }
.la-robot-vacuum:hover .la-robot-vacuum__fx-light, .la-robot-vacuum.la-on .la-robot-vacuum__fx-light { animation: la-robot-vacuum-light 1.3s both; }
.la-robot-vacuum:hover .la-robot-vacuum__fx-crumb-1, .la-robot-vacuum.la-on .la-robot-vacuum__fx-crumb-1 { animation: la-robot-vacuum-crumb-1 1.3s both; }
.la-robot-vacuum:hover .la-robot-vacuum__fx-crumb-2, .la-robot-vacuum.la-on .la-robot-vacuum__fx-crumb-2 { animation: la-robot-vacuum-crumb-2 1.3s both; }
.la-robot-vacuum:hover .la-robot-vacuum__fx-crumb-3, .la-robot-vacuum.la-on .la-robot-vacuum__fx-crumb-3 { animation: la-robot-vacuum-crumb-3 1.3s both; }
@keyframes la-robot-vacuum-robot {
  0% { transform: rotate(0deg); animation-timing-function: linear; }
  9.23% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.54% { transform: rotate(135deg); animation-timing-function: linear; }
  38.46% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.08% { transform: rotate(225deg); animation-timing-function: linear; }
  59.23% { transform: rotate(225deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.08% { transform: rotate(315deg); animation-timing-function: linear; }
  79.23% { transform: rotate(315deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-robot-vacuum-light {
  0% { transform: scale(0); animation-timing-function: linear; }
  35.38% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: scale(0); animation-timing-function: linear; }
  56.92% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.54% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.54% { transform: scale(0); animation-timing-function: linear; }
  76.92% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.54% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.54% { transform: scale(0); animation-timing-function: linear; }
  100% { transform: scale(0); }
}
@keyframes la-robot-vacuum-crumb-1 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(.3); animation-timing-function: steps(1, end); }
  1.54% { opacity: 1; transform: translate(0px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  30.77% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.92% { opacity: 1; transform: translate(-3px, -3px) scale(.6); animation-timing-function: steps(1, end); }
  37% { opacity: 0; transform: translate(-3px, -3px) scale(.6); }
  100% { opacity: 0; transform: translate(-3px, -3px) scale(.6); }
}
@keyframes la-robot-vacuum-crumb-2 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(.3); animation-timing-function: steps(1, end); }
  7.69% { opacity: 1; transform: translate(0px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.15% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  52.31% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.46% { opacity: 1; transform: translate(3px, -3px) scale(.6); animation-timing-function: steps(1, end); }
  58.54% { opacity: 0; transform: translate(3px, -3px) scale(.6); }
  100% { opacity: 0; transform: translate(3px, -3px) scale(.6); }
}
@keyframes la-robot-vacuum-crumb-3 {
  0% { opacity: 0; transform: translate(0px, 0px) scale(.3); animation-timing-function: steps(1, end); }
  25.38% { opacity: 1; transform: translate(0px, 0px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  72.31% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.46% { opacity: 1; transform: translate(3px, 3px) scale(.6); animation-timing-function: steps(1, end); }
  78.54% { opacity: 0; transform: translate(3px, 3px) scale(.6); }
  100% { opacity: 0; transform: translate(3px, 3px) scale(.6); }
}
@media (prefers-reduced-motion: reduce) { .la-robot-vacuum .la-robot-vacuum__robot, .la-robot-vacuum .la-robot-vacuum__fx-light, .la-robot-vacuum .la-robot-vacuum__fx-crumb-1, .la-robot-vacuum .la-robot-vacuum__fx-crumb-2, .la-robot-vacuum .la-robot-vacuum__fx-crumb-3 { animation: none !important; } }
`

export function RobotVacuumIcon({ size = 24, animate, className, ...props }: RobotVacuumIconProps) {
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
      className={`la-robot-vacuum${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      {/* the crumbs */}
      <path className="la-robot-vacuum__fx-crumb-1" fill="currentColor" strokeWidth={0.8} d="m20.7 22.3 1.4-1.8 1.7.7-.2 2.3-1.9.3z" />
      <path className="la-robot-vacuum__fx-crumb-2" fill="currentColor" strokeWidth={0.8} d="m.4 21.5 1.7-.9 1.4 1.3-1.2 1.8-1.8-.2z" />
      <path className="la-robot-vacuum__fx-crumb-3" fill="currentColor" strokeWidth={0.8} d="m.5 2.8.2-2 1.9-.4.9 1.7-1.2 1.4z" />
      <g className="la-robot-vacuum__robot">
        <path d="M19 2v2.8" />
        <path d="M22 5h-2.8" />
        <path d="M2 5h2.8" />
        <path d="M5 2v2.8" />
        <path d="M11 17h2" />
        <path d="M12 12h.01" />
        <path d="M17 12a5 5 0 0 0-10 0" />
        <circle cx="12" cy="12" r="10" />
        <circle className="la-robot-vacuum__fx-light" fill="currentColor" stroke="none" cx="12" cy="12" r="2.5" />
      </g>
    </svg>
  )
}

export default RobotVacuumIcon
