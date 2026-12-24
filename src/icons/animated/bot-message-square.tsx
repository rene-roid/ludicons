import type { SVGProps } from 'react'

export interface BotMessageSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a reply, like bot: the eyes shrink and swell into two dots, a third one joins them in the middle, and the
// three hop in a wave, twice, like the typing dots of a chat; then the eyes open again.
const css = `
.la-bot-message-square .la-bot-message-square__fx-dot { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-bot-message-square:hover .la-bot-message-square__eye, .la-bot-message-square.la-on .la-bot-message-square__eye { animation: la-bot-message-square-eye 0.88s both; }
.la-bot-message-square:hover .la-bot-message-square__fx-dot, .la-bot-message-square.la-on .la-bot-message-square__fx-dot { animation: la-bot-message-square-fx-dot 0.88s both; }
.la-bot-message-square:hover .la-bot-message-square__left, .la-bot-message-square.la-on .la-bot-message-square__left { animation: la-bot-message-square-left 0.88s both; }
.la-bot-message-square:hover .la-bot-message-square__mid, .la-bot-message-square.la-on .la-bot-message-square__mid { animation: la-bot-message-square-mid 0.88s both; }
.la-bot-message-square:hover .la-bot-message-square__right, .la-bot-message-square.la-on .la-bot-message-square__right { animation: la-bot-message-square-right 0.88s both; }
@keyframes la-bot-message-square-eye {
  0%, 2.27% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  15.91%, 79.55% { stroke-width: 3px; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  95.45%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-message-square-fx-dot {
  0%, 9.09% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.45%, 73.86% { transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: scale(0); }
}
@keyframes la-bot-message-square-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 19.32% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  28.41% { transform: translate(-1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  37.5%, 45.45% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  54.55% { transform: translate(-1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  63.64%, 79.55% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-bot-message-square-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 26.14% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  35.23% { transform: translate(0px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  44.32%, 52.27% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  61.36% { transform: translate(0px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  70.45%, 79.55% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-bot-message-square-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 32.95% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  42.05% { transform: translate(1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  51.14%, 59.09% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  68.18% { transform: translate(1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  77.27%, 79.55% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-message-square .la-bot-message-square__eye, .la-bot-message-square .la-bot-message-square__fx-dot, .la-bot-message-square .la-bot-message-square__left, .la-bot-message-square .la-bot-message-square__mid, .la-bot-message-square .la-bot-message-square__right { animation: none !important; } }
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
      <path d="M12 6V2H8" />
      <g className="la-bot-message-square__right">
        <path className="la-bot-message-square__eye" pathLength={1} d="M15 11v2" />
      </g>
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
      <g className="la-bot-message-square__left">
        <path className="la-bot-message-square__eye" pathLength={1} d="M9 11v2" />
      </g>
      <g className="la-bot-message-square__mid">
        <path className="la-bot-message-square__fx-dot" d="M12 12h.01" />
      </g>
    </svg>
  )
}

export default BotMessageSquareIcon
