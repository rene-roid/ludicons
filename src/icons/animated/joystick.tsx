import { type SVGProps, useId } from 'react'

export interface JoystickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The claw machine: a teddy bear is up for grabs, the stick is pulled over to steer, the button is hit, and the claw
// drops out of the ceiling, shuts round the bear and lifts it right out. Got it!
const css = `
.la-joystick .la-joystick__stick { transform-box: view-box; transform-origin: 12px 15px; }
.la-joystick .la-joystick__fx-claw, .la-joystick .la-joystick__fx-bear, .la-joystick .la-joystick__fx-rail { opacity: 0; }
.la-joystick .la-joystick__fx-claw-l, .la-joystick .la-joystick__fx-claw-r { transform-box: view-box; transform-origin: 18.2px 4px; }
.la-joystick .la-joystick__fx-bear { transform-box: view-box; transform-origin: 18.2px 13.2px; }
.la-joystick .la-joystick__fx-rail { transform-box: view-box; transform-origin: 18.2px 1px; }
.la-joystick:hover .la-joystick__stick, .la-joystick.la-on .la-joystick__stick { animation: la-joystick-stick 1.25s both; }
.la-joystick:hover .la-joystick__button, .la-joystick.la-on .la-joystick__button { animation: la-joystick-button 1.25s both; }
.la-joystick:hover .la-joystick__fx-rail, .la-joystick.la-on .la-joystick__fx-rail { animation: la-joystick-rail 1.25s both; }
.la-joystick:hover .la-joystick__fx-claw, .la-joystick.la-on .la-joystick__fx-claw { animation: la-joystick-claw 1.25s both; }
.la-joystick:hover .la-joystick__fx-claw-l, .la-joystick.la-on .la-joystick__fx-claw-l { animation: la-joystick-jawl 1.25s both; }
.la-joystick:hover .la-joystick__fx-claw-r, .la-joystick.la-on .la-joystick__fx-claw-r { animation: la-joystick-jawr 1.25s both; }
.la-joystick:hover .la-joystick__fx-bear, .la-joystick.la-on .la-joystick__fx-bear { animation: la-joystick-bear 1.25s both; }
@keyframes la-joystick-stick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { transform: rotate(-27deg); animation-timing-function: linear; }
  76.8% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.6% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-joystick-button {
  0% { transform: none; animation-timing-function: linear; }
  26.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.4% { transform: translateY(2px); animation-timing-function: linear; }
  40% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-joystick-rail {
  0% { opacity: 0; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  6.4% { opacity: 1; transform: scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.2% { opacity: 1; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  83.28% { opacity: 0; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scaleX(.3); }
}
@keyframes la-joystick-claw {
  0% { opacity: 0; transform: translateY(-13px); animation-timing-function: steps(1, end); }
  29.6% { opacity: 1; transform: translateY(-13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  55.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.4% { opacity: 1; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  74.48% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(-13px); }
}
@keyframes la-joystick-jawl {
  0% { transform: rotate(7deg); animation-timing-function: linear; }
  44.8% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.6% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-joystick-jawr {
  0% { transform: rotate(-7deg); animation-timing-function: linear; }
  44.8% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.6% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-joystick-bear {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  9.6% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: linear; }
  55.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.4% { opacity: 1; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  74.48% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-joystick .la-joystick__stick, .la-joystick .la-joystick__button, .la-joystick .la-joystick__fx-rail, .la-joystick .la-joystick__fx-claw, .la-joystick .la-joystick__fx-claw-l, .la-joystick .la-joystick__fx-claw-r, .la-joystick .la-joystick__fx-bear { animation: none !important; } }
`

export function JoystickIcon({ size = 24, animate, className, ...props }: JoystickIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-joystick-under-${uid}`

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
      <defs>
        <clipPath id={underId}>
          <rect x="12" y="1" width="12" height="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${underId})`}>
        <path className="la-joystick__fx-bear" fill="currentColor" stroke="none" fillRule="evenodd" d="M16 7.2a1.2 1.2 0 0 1 1.4.7a2.6 2.6 0 0 1 1.6 0a1.2 1.2 0 1 1 1.5 1.4a2.5 2.5 0 1 1-4.6 0a1.2 1.2 0 0 1 .1-2.1zM16.7 10.3a0.55 0.55 0 1 0 1.1 0a0.55 0.55 0 1 0 -1.1 0zM18.6 10.3a0.55 0.55 0 1 0 1.1 0a0.55 0.55 0 1 0 -1.1 0zM17.6 11.75a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0z" />
        <g className="la-joystick__fx-claw">
          <path className="la-joystick__fx-claw-cable" d="M18.2-12V4" />
          <path className="la-joystick__fx-claw-hub" fill="currentColor" stroke="none" d="M16.5 4.1a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0z" />
          <path className="la-joystick__fx-claw-l" d="M18.2 4.2c-3.5 .3-5 3.7-3.2 7.6" />
          <path className="la-joystick__fx-claw-r" d="M18.2 4.2c3.5.3 5 3.7 3.2 7.6" />
        </g>
      </g>
      <path className="la-joystick__fx-rail" d="M13.799999999999999 1.1h8.8" />
      <path className="la-joystick__button" d="M6 15v-2" />
      <path d="M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
      <g className="la-joystick__stick">
        <path d="M12 15V9" />
        <circle cx="12" cy="6" r="3" />
      </g>
    </svg>
  )
}

export default JoystickIcon
