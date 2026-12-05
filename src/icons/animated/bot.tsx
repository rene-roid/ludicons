import type { SVGProps } from 'react'

export interface BotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
const css = `
.la-bot__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot__eye { transform-box: fill-box; transform-origin: center; }
.la-bot:hover .la-bot__head, .la-bot.la-on .la-bot__head { animation: la-bot-cock 1s both; }
.la-bot:hover .la-bot__antenna, .la-bot.la-on .la-bot__antenna { animation: la-bot-whip 1s both; }
.la-bot:hover .la-bot__eye, .la-bot.la-on .la-bot__eye { animation: la-bot-blink 1s both; }
@keyframes la-bot-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  27% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  56% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-bot-whip {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  28% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  38% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  56% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  69% { transform: rotate(-11deg); animation-timing-function: ease-in-out; }
  80% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-bot-blink {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 40% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 52% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot .la-bot__head, .la-bot .la-bot__antenna, .la-bot .la-bot__eye { animation: none !important; } }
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
      <g className="la-bot__head">
        <path className="la-bot__antenna" d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path className="la-bot__eye" d="M15 13v2" />
        <path className="la-bot__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotIcon
