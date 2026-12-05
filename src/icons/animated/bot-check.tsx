import type { SVGProps } from 'react'

export interface BotCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot; it blinks twice (the eye
// slits squeeze into flat dashes) and straightens up, the antenna lagging again.
// While the symbol is gone the head is whole again (__fx patches close its corner and give back the right ear),
// and it is cut again the moment the symbol returns.
// Verified: the check is wiped off as it leans away, and ticked again with a pop once it has straightened up.
const css = `
.la-bot-check__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-check__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-check__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-check__fx-heal { opacity: 0; }
.la-bot-check__tick { transform-box: fill-box; transform-origin: center; }
.la-bot-check:hover .la-bot-check__fx-heal, .la-bot-check.la-on .la-bot-check__fx-heal { animation: la-bot-check-heal 1.15s steps(1, end) both; }
.la-bot-check:hover .la-bot-check__head, .la-bot-check.la-on .la-bot-check__head { animation: la-bot-check-cock 1.15s both; }
.la-bot-check:hover .la-bot-check__antenna, .la-bot-check.la-on .la-bot-check__antenna { animation: la-bot-check-whip 1.15s both; }
.la-bot-check:hover .la-bot-check__eye, .la-bot-check.la-on .la-bot-check__eye { animation: la-bot-check-blink 1.15s both; }
.la-bot-check:hover .la-bot-check__check, .la-bot-check.la-on .la-bot-check__check { animation: la-bot-check-tick 1.15s both; }
.la-bot-check:hover .la-bot-check__tick, .la-bot-check.la-on .la-bot-check__tick { animation: la-bot-check-pop 1.15s both; }
@keyframes la-bot-check-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  12.17% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  23.48% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  48.7% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  66.09%, 100% { transform: none; }
}
@keyframes la-bot-check-whip {
  0%, 12.17% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.35% { transform: rotate(20deg); animation-timing-function: ease-in-out; }
  33.04% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  40.87% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  48.7% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  60% { transform: rotate(-14deg); animation-timing-function: ease-in-out; }
  69.57% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bot-check-blink {
  0%, 27.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.3% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.65% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.13% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.35%, 100% { transform: none; }
}
@keyframes la-bot-check-heal {
  0% { opacity: 0; }
  10% { opacity: 1; }
  64%, 100% { opacity: 0; }
}
@keyframes la-bot-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  10%, 64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  77%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-check-pop {
  0%, 76% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83% { transform: scale(1.3) rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-check .la-bot-check__fx-heal, .la-bot-check .la-bot-check__head, .la-bot-check .la-bot-check__antenna, .la-bot-check .la-bot-check__eye, .la-bot-check .la-bot-check__check, .la-bot-check .la-bot-check__tick { animation: none !important; } }
`

export function BotCheckIcon({ size = 24, animate, className, ...props }: BotCheckIconProps) {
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
      className={`la-bot-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-check__head">
        <path className="la-bot-check__antenna" d="M12 8V4H8" />
        <path className="la-bot-check__eye" d="M15 13v2" />
        <g className="la-bot-check__tick">
          <path className="la-bot-check__check" pathLength={1} d="m16 19 2 2 4-4" />
        </g>
        <path d="M2 14h2" />
        <path className="la-bot-check__fx-heal" d="M12 20h6a2 2 0 0 0 2-2v-4.5" />
        <path className="la-bot-check__fx-heal" d="M20 14h2" />
        <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-check__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotCheckIcon
