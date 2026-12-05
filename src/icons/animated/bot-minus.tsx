import type { SVGProps } from 'react'

export interface BotMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
// While the symbol is gone the head is whole again (__fx patches close its corner and give back the right ear),
// and it is cut again the moment the symbol returns.
// Removed: the minus is wiped off as it leans away, and struck back across from left to right, like a pen
// stroke, once it has straightened up.
const css = `
.la-bot-minus__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-minus__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-minus__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-minus__fx-heal { opacity: 0; }
.la-bot-minus:hover .la-bot-minus__fx-heal, .la-bot-minus.la-on .la-bot-minus__fx-heal { animation: la-bot-minus-heal 1.15s steps(1, end) both; }
.la-bot-minus:hover .la-bot-minus__head, .la-bot-minus.la-on .la-bot-minus__head { animation: la-bot-minus-cock 1.15s both; }
.la-bot-minus:hover .la-bot-minus__antenna, .la-bot-minus.la-on .la-bot-minus__antenna { animation: la-bot-minus-whip 1.15s both; }
.la-bot-minus:hover .la-bot-minus__eye, .la-bot-minus.la-on .la-bot-minus__eye { animation: la-bot-minus-blink 1.15s both; }
.la-bot-minus:hover .la-bot-minus__minus, .la-bot-minus.la-on .la-bot-minus__minus { animation: la-bot-minus-strike 1.15s both; }
@keyframes la-bot-minus-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12.17% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  23.48% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  48.7% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  66.09%, 100% { transform: none; }
}
@keyframes la-bot-minus-whip {
  0%, 12.17% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.35% { transform: rotate(28deg); animation-timing-function: ease-in-out; }
  33.04% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40.87% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  48.7% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  60% { transform: rotate(-18deg); animation-timing-function: ease-in-out; }
  69.57% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bot-minus-blink {
  0%, 26.96% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.57%, 34.78% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 45.22% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7%, 100% { transform: none; }
}
@keyframes la-bot-minus-heal {
  0% { opacity: 0; }
  5% { opacity: 1; }
  65%, 100% { opacity: 0; }
}
@keyframes la-bot-minus-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  65% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-minus .la-bot-minus__fx-heal, .la-bot-minus .la-bot-minus__head, .la-bot-minus .la-bot-minus__antenna, .la-bot-minus .la-bot-minus__eye, .la-bot-minus .la-bot-minus__minus { animation: none !important; } }
`

export function BotMinusIcon({ size = 24, animate, className, ...props }: BotMinusIconProps) {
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
      className={`la-bot-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-minus__head">
        <path className="la-bot-minus__antenna" d="M12 8V4H8" />
        <path className="la-bot-minus__eye" d="M15 13v2" />
        <path d="M2 14h2" />
        <path className="la-bot-minus__fx-heal" d="M12 20h6a2 2 0 0 0 2-2v-3" />
        <path className="la-bot-minus__fx-heal" d="M20 14h2" />
        <path d="M20 15v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-minus__minus" pathLength={1} d="M22 19h-6" />
        <path className="la-bot-minus__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotMinusIcon
