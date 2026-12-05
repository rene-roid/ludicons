import type { SVGProps } from 'react'

export interface BotMessageSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
// Chatbot: first a new message arrives: the speech bubble ducks back into its tail and pops out of it again, like a
// chat bubble appearing; the robot inside then cocks its head and blinks.
const css = `
.la-bot-message-square__head { transform-box: view-box; transform-origin: 12px 12px; }
.la-bot-message-square__antenna { transform-box: view-box; transform-origin: 12px 6px; }
.la-bot-message-square__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-message-square__talk { transform-box: view-box; transform-origin: 4.5px 21px; }
.la-bot-message-square:hover .la-bot-message-square__talk, .la-bot-message-square.la-on .la-bot-message-square__talk { animation: la-bot-message-square-arrive 1.2s both; }
.la-bot-message-square:hover .la-bot-message-square__head, .la-bot-message-square.la-on .la-bot-message-square__head { animation: la-bot-message-square-cock 1.2s both; }
.la-bot-message-square:hover .la-bot-message-square__antenna, .la-bot-message-square.la-on .la-bot-message-square__antenna { animation: la-bot-message-square-whip 1.2s both; }
.la-bot-message-square:hover .la-bot-message-square__eye, .la-bot-message-square.la-on .la-bot-message-square__eye { animation: la-bot-message-square-blink 1.2s both; }
@keyframes la-bot-message-square-cock {
  0%, 21.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  33.33% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  44.17% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  68.33% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-bot-message-square-whip {
  0%, 21.67%, 33.33% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  45% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  53.33% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  60.83% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  68.33% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  79.17% { transform: rotate(-18deg); animation-timing-function: ease-in-out; }
  88.33% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.33%, 100% { transform: none; }
}
@keyframes la-bot-message-square-blink {
  0%, 21.67%, 47.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 55% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 65% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.33%, 100% { transform: none; }
}
@keyframes la-bot-message-square-arrive {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  7%, 9% { transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-message-square .la-bot-message-square__talk, .la-bot-message-square .la-bot-message-square__head, .la-bot-message-square .la-bot-message-square__antenna, .la-bot-message-square .la-bot-message-square__eye { animation: none !important; } }
`

export function BotMessageSquareIcon({ size = 24, animate, className, ...props }: BotMessageSquareIconProps) {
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
      className={`la-bot-message-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-message-square__talk">
        <g className="la-bot-message-square__head">
          <path className="la-bot-message-square__antenna" d="M12 6V2H8" />
          <path className="la-bot-message-square__eye" d="M15 11v2" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
          <path className="la-bot-message-square__eye" d="M9 11v2" />
        </g>
      </g>
    </svg>
  )
}

export default BotMessageSquareIcon
