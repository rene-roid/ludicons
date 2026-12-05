import type { SVGProps } from 'react'

export interface BotPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
// While the symbol is gone the head is whole again (__fx patches close its corner and give back the right ear),
// and it is cut again the moment the symbol returns.
// Added: the plus is wiped off as it leans away and built again once it has straightened up: the upright
// bar is drawn down, then the crossbar is struck across from left to right.
const css = `
.la-bot-plus__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-plus__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-plus__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-plus__fx-heal { opacity: 0; }
.la-bot-plus:hover .la-bot-plus__fx-heal, .la-bot-plus.la-on .la-bot-plus__fx-heal { animation: la-bot-plus-heal 1.15s steps(1, end) both; }
.la-bot-plus:hover .la-bot-plus__head, .la-bot-plus.la-on .la-bot-plus__head { animation: la-bot-plus-cock 1.15s both; }
.la-bot-plus:hover .la-bot-plus__antenna, .la-bot-plus.la-on .la-bot-plus__antenna { animation: la-bot-plus-whip 1.15s both; }
.la-bot-plus:hover .la-bot-plus__eye, .la-bot-plus.la-on .la-bot-plus__eye { animation: la-bot-plus-blink 1.15s both; }
.la-bot-plus:hover .la-bot-plus__bar, .la-bot-plus.la-on .la-bot-plus__bar { animation: la-bot-plus-bar 1.15s both; }
.la-bot-plus:hover .la-bot-plus__cross, .la-bot-plus.la-on .la-bot-plus__cross { animation: la-bot-plus-cross 1.15s both; }
@keyframes la-bot-plus-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12.17% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  23.48% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  48.7% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  66.09%, 100% { transform: none; }
}
@keyframes la-bot-plus-whip {
  0%, 12.17% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.35% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  33.04% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40.87% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  48.7% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  60% { transform: rotate(-18deg); animation-timing-function: ease-in-out; }
  69.57% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bot-plus-blink {
  0%, 26.96% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.57%, 34.78% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 45.22% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7%, 100% { transform: none; }
}
@keyframes la-bot-plus-heal {
  0% { opacity: 0; }
  5% { opacity: 1; }
  64%, 100% { opacity: 0; }
}
@keyframes la-bot-plus-bar {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5%, 64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-plus-cross {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  79%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-plus .la-bot-plus__fx-heal, .la-bot-plus .la-bot-plus__head, .la-bot-plus .la-bot-plus__antenna, .la-bot-plus .la-bot-plus__eye, .la-bot-plus .la-bot-plus__bar, .la-bot-plus .la-bot-plus__cross { animation: none !important; } }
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
        <path className="la-bot-plus__bar" pathLength={1} d="M19 16v6" />
        <path className="la-bot-plus__cross" pathLength={1} d="M22 19h-6" />
        <path d="M2 14h2" />
        <path className="la-bot-plus__fx-heal" d="M12 20h6a2 2 0 0 0 2-2v-6" />
        <path className="la-bot-plus__fx-heal" d="M20 14h2" />
        <path d="M20 12v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-plus__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotPlusIcon
