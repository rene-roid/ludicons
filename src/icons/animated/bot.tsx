import type { SVGProps } from 'react'

export interface BotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working on it: the eyes shrink and swell into two dots, a third one joins them in the middle, and the three hop in
// a wave, twice, like the typing dots of a chat; then the eyes open again.
const css = `
.la-bot .la-bot__fx-dot { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-bot:hover .la-bot__eye, .la-bot.la-on .la-bot__eye { animation: la-bot-eye 0.88s both; }
.la-bot:hover .la-bot__fx-dot, .la-bot.la-on .la-bot__fx-dot { animation: la-bot-fx-dot 0.88s both; }
.la-bot:hover .la-bot__left, .la-bot.la-on .la-bot__left { animation: la-bot-left 0.88s both; }
.la-bot:hover .la-bot__mid, .la-bot.la-on .la-bot__mid { animation: la-bot-mid 0.88s both; }
.la-bot:hover .la-bot__right, .la-bot.la-on .la-bot__right { animation: la-bot-right 0.88s both; }
@keyframes la-bot-eye {
  0%, 2.27% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  15.91%, 79.55% { stroke-width: 3px; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  95.45%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-fx-dot {
  0%, 9.09% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.45%, 73.86% { transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: scale(0); }
}
@keyframes la-bot-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 19.32% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  28.41% { transform: translate(-1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  37.5%, 45.45% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  54.55% { transform: translate(-1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  63.64%, 79.55% { transform: translate(-1.1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-bot-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 26.14% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  35.23% { transform: translate(0px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  44.32%, 52.27% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  61.36% { transform: translate(0px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  70.45%, 79.55% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-bot-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.91%, 32.95% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  42.05% { transform: translate(1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  51.14%, 59.09% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  68.18% { transform: translate(1.1px, -2.8px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  77.27%, 79.55% { transform: translate(1.1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot .la-bot__eye, .la-bot .la-bot__fx-dot, .la-bot .la-bot__left, .la-bot .la-bot__mid, .la-bot .la-bot__right { animation: none !important; } }
`

export function BotIcon({ size = 24, animate, className, ...props }: BotIconProps) {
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
      className={`la-bot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <g className="la-bot__right">
        <path className="la-bot__eye" pathLength={1} d="M15 13v2" />
      </g>
      <g className="la-bot__left">
        <path className="la-bot__eye" pathLength={1} d="M9 13v2" />
      </g>
      <g className="la-bot__mid">
        <path className="la-bot__fx-dot" d="M12 14h.01" />
      </g>
    </svg>
  )
}

export default BotIcon
