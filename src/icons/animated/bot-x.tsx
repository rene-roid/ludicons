import type { SVGProps } from 'react'

export interface BotXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it leans the other way, then cocks its head to one side with a servo jerk
// about the middle of its face, the bent antenna whipping after it on its own pivot, and straightens up.
// Denied: as it straightens, the X in its corner pops (an error), and it shakes its head "no" hard: the head
// swings side to side while the squinting eyes slide the same way inside it (they lead the outline, so it reads
// as a turning head), the antenna whipping the opposite way at every turn; each shake smaller, easing to rest.
// The tilts stay under 9 degrees so the X's corner never leaves the frame.
const css = `
.la-bot-x__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-x__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-x__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-x__x { transform-box: fill-box; transform-origin: center; }
.la-bot-x:hover .la-bot-x__head, .la-bot-x.la-on .la-bot-x__head { animation: la-bot-x-cock 1.3s both; }
.la-bot-x:hover .la-bot-x__antenna, .la-bot-x.la-on .la-bot-x__antenna { animation: la-bot-x-whip 1.3s both; }
.la-bot-x:hover .la-bot-x__eye, .la-bot-x.la-on .la-bot-x__eye { animation: la-bot-x-squint 1.3s both; }
.la-bot-x:hover .la-bot-x__x, .la-bot-x.la-on .la-bot-x__x { animation: la-bot-x-pop 1.3s both; }
@keyframes la-bot-x-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  18% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  25% { transform: rotate(-8.5deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  35%, 40% { transform: none; animation-timing-function: ease-in-out; }
  47% { transform: translateX(1.1px) rotate(5deg); animation-timing-function: ease-in-out; }
  54% { transform: translateX(-1.1px) rotate(-5deg); animation-timing-function: ease-in-out; }
  61% { transform: translateX(1px) rotate(4.5deg); animation-timing-function: ease-in-out; }
  68% { transform: translateX(-.6px) rotate(-2.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-bot-x-whip {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  19% { transform: rotate(24deg); animation-timing-function: ease-in-out; }
  27% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  35%, 42% { transform: none; animation-timing-function: ease-in-out; }
  49% { transform: rotate(-16deg); animation-timing-function: ease-in-out; }
  56% { transform: rotate(14deg); animation-timing-function: ease-in-out; }
  63% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  71% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-bot-x-squint {
  0%, 38% { transform: none; animation-timing-function: ease-in-out; }
  47% { transform: translateX(1.6px) scaleY(.5); animation-timing-function: ease-in-out; }
  54% { transform: translateX(-1.6px) scaleY(.5); animation-timing-function: ease-in-out; }
  61% { transform: translateX(1.5px) scaleY(.5); animation-timing-function: ease-in-out; }
  68% { transform: translateX(-.8px) scaleY(.7); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-bot-x-pop {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37% { transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-x .la-bot-x__head, .la-bot-x .la-bot-x__antenna, .la-bot-x .la-bot-x__eye, .la-bot-x .la-bot-x__x { animation: none !important; } }
`

export function BotXIcon({ size = 24, animate, className, ...props }: BotXIconProps) {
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
      className={`la-bot-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-x__head">
        <path className="la-bot-x__antenna" d="M12 8V4H8" />
        <path className="la-bot-x__eye" d="M15 13v1.5" />
        <g className="la-bot-x__x">
          <path d="m18 17 4 4" />
          <path d="m22 17-4 4" />
        </g>
        <path d="M2 14h2" />
        <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8" />
        <path className="la-bot-x__eye" d="M9 13v2" />
      </g>
    </svg>
  )
}

export default BotXIcon
