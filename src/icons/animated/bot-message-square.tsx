import type { SVGProps } from 'react'

export interface BotMessageSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
// Chatbot: once it has straightened up it talks: the speech bubble bobs up off its tail three times, like
// syllables.
const css = `
.la-bot-message-square__head { transform-box: view-box; transform-origin: 12px 12px; }
.la-bot-message-square__antenna { transform-box: view-box; transform-origin: 12px 6px; }
.la-bot-message-square__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-message-square__talk { transform-box: view-box; transform-origin: 4.5px 21px; }
.la-bot-message-square:hover .la-bot-message-square__talk, .la-bot-message-square.la-on .la-bot-message-square__talk { animation: la-bot-message-square-talk 1.3s both; }
.la-bot-message-square:hover .la-bot-message-square__head, .la-bot-message-square.la-on .la-bot-message-square__head { animation: la-bot-message-square-cock 1.3s both; }
.la-bot-message-square:hover .la-bot-message-square__antenna, .la-bot-message-square.la-on .la-bot-message-square__antenna { animation: la-bot-message-square-whip 1.3s both; }
.la-bot-message-square:hover .la-bot-message-square__eye, .la-bot-message-square.la-on .la-bot-message-square__eye { animation: la-bot-message-square-blink 1.3s both; }
@keyframes la-bot-message-square-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  10.77% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  20.77% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  43.08% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  58.46%, 100% { transform: none; }
}
@keyframes la-bot-message-square-whip {
  0%, 10.77% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.54% { transform: rotate(20deg); animation-timing-function: ease-in-out; }
  29.23% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  36.15% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  43.08% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53.08% { transform: rotate(-14deg); animation-timing-function: ease-in-out; }
  61.54% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.77%, 100% { transform: none; }
}
@keyframes la-bot-message-square-blink {
  0%, 24.62% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.69% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.54% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.62% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.23%, 100% { transform: none; }
}
@keyframes la-bot-message-square-talk {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  80% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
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
