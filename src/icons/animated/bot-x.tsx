import type { SVGProps } from 'react'

export interface BotXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it cocks its head to one side with a servo jerk, the bent antenna whipping
// after it, blinks, and straightens up. Crashed: the X lifts off and slams down, and the robot is knocked out: its
// eyes turn into two little crosses and its antenna is left hanging crooked. Then it reboots: a flat blink, eyes
// open, antenna up.
const css = `
.la-bot-x .la-bot-x__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-x .la-bot-x__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-x .la-bot-x__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-x .la-bot-x__cross { transform-box: fill-box; transform-origin: center; }
.la-bot-x .la-bot-x__fx-dead { opacity: 0; }
.la-bot-x:hover .la-bot-x__head, .la-bot-x.la-on .la-bot-x__head { animation: la-bot-x-cock 1.25s both; }
.la-bot-x:hover .la-bot-x__knock, .la-bot-x.la-on .la-bot-x__knock { animation: la-bot-x-knock 1.25s both; }
.la-bot-x:hover .la-bot-x__antenna, .la-bot-x.la-on .la-bot-x__antenna { animation: la-bot-x-flop 1.25s both; }
.la-bot-x:hover .la-bot-x__eye, .la-bot-x.la-on .la-bot-x__eye { animation: la-bot-x-eyes 1.25s both; }
.la-bot-x:hover .la-bot-x__cross, .la-bot-x.la-on .la-bot-x__cross { animation: la-bot-x-slam 1.25s both; }
.la-bot-x:hover .la-bot-x__fx-dead, .la-bot-x.la-on .la-bot-x__fx-dead { animation: la-bot-x-dead 1.25s steps(1, end) both; }
@keyframes la-bot-x-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.8% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  17.6% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  32.8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-bot-x-knock {
  0%, 49.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.8% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-bot-x-flop {
  0%, 8.8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.4% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  25.6% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  32.8%, 50.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.6%, 79.2% { transform: rotate(40deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-bot-x-eyes {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  20.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.2%, 27.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.4% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  78.4% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4%, 100% { opacity: 1; transform: none; }
}
@keyframes la-bot-x-dead {
  0% { opacity: 0; }
  50.4% { opacity: 1; }
  78.4% { opacity: 0; }
}
@keyframes la-bot-x-slam {
  0%, 34.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { transform: translate(-.6px, -2.6px) rotate(-22deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-x .la-bot-x__head, .la-bot-x .la-bot-x__knock, .la-bot-x .la-bot-x__antenna, .la-bot-x .la-bot-x__eye, .la-bot-x .la-bot-x__cross, .la-bot-x .la-bot-x__fx-dead { animation: none !important; } }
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
      <g className="la-bot-x__knock">
        <g className="la-bot-x__head">
          <path className="la-bot-x__antenna" d="M12 8V4H8" />
          <path className="la-bot-x__eye" d="M15 13v1.5" />
          <path className="la-bot-x__eye" d="M9 13v2" />
          <path className="la-bot-x__fx-dead" strokeWidth={1.6} d="m7.6 12.6 2.8 2.8M10.4 12.6l-2.8 2.8M13.7 12.6l2.8 2.8M16.5 12.6l-2.8 2.8" />
          <path d="M2 14h2" />
          <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8" />
          <g className="la-bot-x__cross">
            <path d="m18 17 4 4" />
            <path d="m22 17-4 4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BotXIcon
