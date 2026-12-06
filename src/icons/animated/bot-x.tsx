import type { SVGProps } from 'react'

export interface BotXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up.
// While the symbol is gone the head is whole again (__fx patches close its corner, give back the right ear and
// the rest of the right eye), and it is cut again the moment the symbol returns.
// Denied: the X is snatched off (it lifts toward you and fades) as it leans away; once it has straightened, the X
// is stamped back into its corner (falls from 2.6x, tilted, fast ease-in) and the blow makes it shake its head
// "no", the antenna whipping the opposite way at every turn, each shake smaller, easing to rest.
const css = `
.la-bot-x { overflow: visible; }
.la-bot-x__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-x__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-x__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-x__x { transform-box: fill-box; transform-origin: center; }
.la-bot-x__fx-heal { opacity: 0; }
.la-bot-x:hover .la-bot-x__fx-heal, .la-bot-x.la-on .la-bot-x__fx-heal { animation: la-bot-x-heal 1.3s steps(1, end) both; }
.la-bot-x:hover .la-bot-x__head, .la-bot-x.la-on .la-bot-x__head { animation: la-bot-x-cock 1.3s both; }
.la-bot-x:hover .la-bot-x__antenna, .la-bot-x.la-on .la-bot-x__antenna { animation: la-bot-x-whip 1.3s both; }
.la-bot-x:hover .la-bot-x__eye, .la-bot-x.la-on .la-bot-x__eye { animation: la-bot-x-blink 1.3s both; }
.la-bot-x:hover .la-bot-x__x, .la-bot-x.la-on .la-bot-x__x { animation: la-bot-x-stamp 1.3s both; }
@keyframes la-bot-x-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  11.54% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  22.31% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  52.31%, 55.38% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  60.77% { transform: rotate(11deg); animation-timing-function: ease-in-out; }
  68.46% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  75.77% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  82.69% { transform: rotate(-3.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  93.08%, 100% { transform: none; }
}
@keyframes la-bot-x-whip {
  0%, 11.54% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  23.08% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  30.77% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  37.69% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  44.62%, 56.92% { transform: none; animation-timing-function: ease-in-out; }
  63.08% { transform: rotate(-16deg); animation-timing-function: ease-in-out; }
  70.77% { transform: rotate(14deg); animation-timing-function: ease-in-out; }
  78.08% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  85% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95.38%, 100% { transform: none; }
}
@keyframes la-bot-x-blink {
  0%, 23.85% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.15%, 30.77% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.08% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.38%, 40% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08%, 100% { transform: none; }
}
@keyframes la-bot-x-heal {
  0% { opacity: 0; }
  5.38% { opacity: 1; }
  55.38%, 100% { opacity: 0; }
}
@keyframes la-bot-x-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  8.08% { transform: scale(1.6) rotate(-12deg); opacity: 0; }
  8.15%, 49.23% { transform: scale(2.6) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  51.92% { opacity: 1; }
  55.38% { transform: scale(.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.69%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-x .la-bot-x__fx-heal, .la-bot-x .la-bot-x__head, .la-bot-x .la-bot-x__antenna, .la-bot-x .la-bot-x__eye, .la-bot-x .la-bot-x__x { animation: none !important; } }
`

export function BotXIcon({ size = 24, animate, className, ...props }: BotXIconProps) {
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
      className={`la-bot-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-x__head">
        <path className="la-bot-x__antenna" d="M12 8V4H8" />
        <g className="la-bot-x__eye">
          <path d="M15 13v1.5" />
          <path className="la-bot-x__fx-heal" d="M15 14.5v.5" />
        </g>
        <g className="la-bot-x__x">
          <path d="m18 17 4 4" />
          <path d="m22 17-4 4" />
        </g>
        <path d="M2 14h2" />
        <path className="la-bot-x__fx-heal" d="M14 20h4a2 2 0 0 0 2-2v-4.5" />
        <path className="la-bot-x__fx-heal" d="M20 14h2" />
        <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8" />
        <path className="la-bot-x__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotXIcon
