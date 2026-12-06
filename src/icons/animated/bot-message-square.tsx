import type { SVGProps } from 'react'

export interface BotMessageSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot, and straightens up.
// Typing a reply: once it is upright its eye slits shrink into dots (centred dashes of length 0, so the round caps
// stay round), a third dot pops up between them, and the three bounce in a wave, twice, like a chat typing
// indicator; the middle dot goes and the eyes open again.
const css = `
.la-bot-message-square__head { transform-box: view-box; transform-origin: 12px 12px; }
.la-bot-message-square__antenna { transform-box: view-box; transform-origin: 12px 6px; }
.la-bot-message-square__fx-dot { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-bot-message-square:hover .la-bot-message-square__head, .la-bot-message-square.la-on .la-bot-message-square__head { animation: la-bot-message-square-cock 1.25s both; }
.la-bot-message-square:hover .la-bot-message-square__antenna, .la-bot-message-square.la-on .la-bot-message-square__antenna { animation: la-bot-message-square-whip 1.25s both; }
.la-bot-message-square:hover .la-bot-message-square__eye, .la-bot-message-square.la-on .la-bot-message-square__eye { animation: la-bot-message-square-dot 1.25s both; }
.la-bot-message-square:hover .la-bot-message-square__fx-dot, .la-bot-message-square.la-on .la-bot-message-square__fx-dot { animation: la-bot-message-square-pop 1.25s both; }
.la-bot-message-square:hover .la-bot-message-square__hop-l, .la-bot-message-square.la-on .la-bot-message-square__hop-l { animation: la-bot-message-square-hop-l 1.25s both; }
.la-bot-message-square:hover .la-bot-message-square__hop-m, .la-bot-message-square.la-on .la-bot-message-square__hop-m { animation: la-bot-message-square-hop-m 1.25s both; }
.la-bot-message-square:hover .la-bot-message-square__hop-r, .la-bot-message-square.la-on .la-bot-message-square__hop-r { animation: la-bot-message-square-hop-r 1.25s both; }
@keyframes la-bot-message-square-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  10.4% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  20.8% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  28.8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-bot-message-square-whip {
  0%, 10.4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.6% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  28.8% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  34.4% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6%, 100% { transform: none; }
}
@keyframes la-bot-message-square-dot {
  0%, 38.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  44.8%, 87.2% { stroke-dasharray: 0 2.1; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  95.2%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-message-square-pop {
  0%, 42.4% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 81.6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  86.4%, 100% { transform: scale(0); }
}
@keyframes la-bot-message-square-hop-l {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  53.6% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  59.2%, 65.6% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  71.2% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  76.8%, 100% { transform: none; }
}
@keyframes la-bot-message-square-hop-m {
  0%, 52.8% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  58.4% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  64%, 70.4% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  76% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  81.6%, 100% { transform: none; }
}
@keyframes la-bot-message-square-hop-r {
  0%, 57.6% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  63.2% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  68.8%, 75.2% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  80.8% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  86.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-message-square .la-bot-message-square__head, .la-bot-message-square .la-bot-message-square__antenna, .la-bot-message-square .la-bot-message-square__eye, .la-bot-message-square .la-bot-message-square__fx-dot, .la-bot-message-square .la-bot-message-square__hop-l, .la-bot-message-square .la-bot-message-square__hop-m, .la-bot-message-square .la-bot-message-square__hop-r { animation: none !important; } }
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
      <g className="la-bot-message-square__head">
        <path className="la-bot-message-square__antenna" d="M12 6V2H8" />
        <g className="la-bot-message-square__hop-r">
          <path className="la-bot-message-square__eye" pathLength={1} d="M15 11v2" />
        </g>
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
        <g className="la-bot-message-square__hop-l">
          <path className="la-bot-message-square__eye" pathLength={1} d="M9 11v2" />
        </g>
        <g className="la-bot-message-square__hop-m">
          <path className="la-bot-message-square__fx-dot" d="M12 12h.01" />
        </g>
      </g>
    </svg>
  )
}

export default BotMessageSquareIcon
