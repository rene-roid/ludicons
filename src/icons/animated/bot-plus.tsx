import type { SVGProps } from 'react'

export interface BotPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
// Added: it starts with the plus pressed in like a button; the robot comes alive with the head-cock and blinks
// while the plus eases back out.
const css = `
.la-bot-plus__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-plus__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-plus__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-bot-plus:hover .la-bot-plus__plus, .la-bot-plus.la-on .la-bot-plus__plus { animation: la-bot-plus-press 1s both; }
.la-bot-plus:hover .la-bot-plus__head, .la-bot-plus.la-on .la-bot-plus__head { animation: la-bot-plus-cock 1s both; }
.la-bot-plus:hover .la-bot-plus__antenna, .la-bot-plus.la-on .la-bot-plus__antenna { animation: la-bot-plus-whip 1s both; }
.la-bot-plus:hover .la-bot-plus__eye, .la-bot-plus.la-on .la-bot-plus__eye { animation: la-bot-plus-blink 1s both; }
@keyframes la-bot-plus-cock {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  18% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  31% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bot-plus-whip {
  0%, 4%, 18% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  32% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  42% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  51% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  60% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  73% { transform: rotate(-18deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-bot-plus-blink {
  0%, 4%, 35% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 44% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 56% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-bot-plus-press {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6%, 14% { transform: scale(.6); stroke-width: 2.5px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-plus .la-bot-plus__plus, .la-bot-plus .la-bot-plus__head, .la-bot-plus .la-bot-plus__antenna, .la-bot-plus .la-bot-plus__eye { animation: none !important; } }
`

export function BotPlusIcon({ size = 24, animate, className, ...props }: BotPlusIconProps) {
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
      className={`la-bot-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-plus__head">
        <path className="la-bot-plus__antenna" d="M12 8V4H8" />
        <path className="la-bot-plus__eye" d="M15 13v2" />
        <g className="la-bot-plus__plus">
          <path d="M19 16v6" />
          <path d="M22 19h-6" />
        </g>
        <path d="M2 14h2" />
        <path d="M20 12v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-plus__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotPlusIcon
