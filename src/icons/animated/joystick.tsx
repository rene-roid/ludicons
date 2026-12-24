import type { SVGProps } from 'react'

export interface JoystickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Played: the ball of the stick is gripped and goes solid, the stick is pulled over to the left and thrown across
// to the right while the button is pressed, and then it is let go and glides back upright.
const css = `
.la-joystick .la-joystick__stick { transform-box: view-box; transform-origin: 12px 15px; }
.la-joystick .la-joystick__fx-grip { transform-box: view-box; transform-origin: 12px 6px; opacity: 0; }
.la-joystick:hover .la-joystick__stick, .la-joystick.la-on .la-joystick__stick { animation: la-joystick-stick 1s both; }
.la-joystick:hover .la-joystick__fx-grip, .la-joystick.la-on .la-joystick__fx-grip { animation: la-joystick-grip 1s both; }
.la-joystick:hover .la-joystick__button, .la-joystick.la-on .la-joystick__button { animation: la-joystick-button 1s both; }
@keyframes la-joystick-stick {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 28% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50%, 64% { transform: rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-joystick-grip {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  15%, 70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-joystick-button {
  0%, 43% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  52%, 62% { stroke-dasharray: .05 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { stroke-dasharray: 1.05 2.1; }
}
@media (prefers-reduced-motion: reduce) { .la-joystick .la-joystick__stick, .la-joystick .la-joystick__fx-grip, .la-joystick .la-joystick__button { animation: none !important; } }
`

export function JoystickIcon({ size = 24, animate, className, ...props }: JoystickIconProps) {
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
      className={`la-joystick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="6" x="3" y="15" rx="2" />
      <path className="la-joystick__button" pathLength={1} d="M6 15v-2" />
      <g className="la-joystick__stick">
        <path d="M12 15V9" />
        <circle cx="12" cy="6" r="3" />
        <circle className="la-joystick__fx-grip" cx="12" cy="6" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default JoystickIcon
