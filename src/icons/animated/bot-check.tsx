import type { SVGProps } from 'react'

export interface BotCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it cocks its head to one side with a servo jerk, the bent antenna whipping
// after it, blinks, and straightens up. Verified human: the check winds up and is flicked out, and the robot jumps
// for joy, its eyes and mouth lighting up in a smile.
const css = `
.la-bot-check .la-bot-check__fx-joy { opacity: 0; }
.la-bot-check .la-bot-check__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-check .la-bot-check__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-check .la-bot-check__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-check:hover .la-bot-check__head, .la-bot-check.la-on .la-bot-check__head { animation: la-bot-check-head 1.25s both; }
.la-bot-check:hover .la-bot-check__antenna, .la-bot-check.la-on .la-bot-check__antenna { animation: la-bot-check-antenna 1.25s both; }
.la-bot-check:hover .la-bot-check__hop, .la-bot-check.la-on .la-bot-check__hop { animation: la-bot-check-hop 1.25s both; }
.la-bot-check:hover .la-bot-check__tick, .la-bot-check.la-on .la-bot-check__tick { animation: la-bot-check-tick 1.25s both; }
.la-bot-check:hover .la-bot-check__eye, .la-bot-check.la-on .la-bot-check__eye { animation: la-bot-check-eye 1.25s both; }
.la-bot-check:hover .la-bot-check__fx-joy, .la-bot-check.la-on .la-bot-check__fx-joy { animation: la-bot-check-joy 1.25s both; }
@keyframes la-bot-check-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.8% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  17.6% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  32.8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44.8%, 100% { transform: none; }
}
@keyframes la-bot-check-antenna {
  0%, 8.8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.4% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  25.6% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  32.8%, 100% { transform: none; }
}
@keyframes la-bot-check-hop {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.2% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.2%, 100% { transform: none; }
}
@keyframes la-bot-check-tick {
  0%, 39.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 50.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.8%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-check-eye {
  0%, 20.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.2%, 27.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  56% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  88% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.4%, 100% { opacity: 1; transform: none; }
}
@keyframes la-bot-check-joy {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-check .la-bot-check__head, .la-bot-check .la-bot-check__antenna, .la-bot-check .la-bot-check__hop, .la-bot-check .la-bot-check__tick, .la-bot-check .la-bot-check__eye, .la-bot-check .la-bot-check__fx-joy { animation: none !important; } }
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
      <g className="la-bot-check__hop">
        <g className="la-bot-check__head">
          <path className="la-bot-check__antenna" d="M12 8V4H8" />
          <path className="la-bot-check__eye" d="M15 13v2" />
          <path className="la-bot-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
          <path d="M2 14h2" />
          <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
          <path className="la-bot-check__eye" d="M9 13v2" />
          <path className="la-bot-check__fx-joy" d="M7.6 14.4 9 12.6l1.4 1.8M13.6 14.4l1.4-1.8 1.4 1.8M9.6 16.6a3.4 3.4 0 0 0 4.8 0" />
        </g>
      </g>
    </svg>
  )
}

export default BotCheckIcon
