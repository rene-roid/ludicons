import type { SVGProps } from 'react'

export interface BotPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it cocks its head to one side with a servo jerk, the bent antenna whipping
// after it, blinks, and straightens up. One more: the plus is pressed in and out pops a baby robot in its place,
// hopping on the spot, and the big one beams at it; then it folds back up into the plus.
const css = `
.la-bot-plus .la-bot-plus__fx-joy, .la-bot-plus .la-bot-plus__fx-baby { opacity: 0; }
.la-bot-plus .la-bot-plus__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-plus .la-bot-plus__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-plus .la-bot-plus__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-plus .la-bot-plus__plus { transform-box: view-box; transform-origin: 19px 19px; }
.la-bot-plus .la-bot-plus__fx-baby { transform-box: view-box; transform-origin: 19.7px 22.5px; }
.la-bot-plus:hover .la-bot-plus__head, .la-bot-plus.la-on .la-bot-plus__head { animation: la-bot-plus-head 1.25s both; }
.la-bot-plus:hover .la-bot-plus__antenna, .la-bot-plus.la-on .la-bot-plus__antenna { animation: la-bot-plus-antenna 1.25s both; }
.la-bot-plus:hover .la-bot-plus__eye, .la-bot-plus.la-on .la-bot-plus__eye { animation: la-bot-plus-eye 1.25s both; }
.la-bot-plus:hover .la-bot-plus__fx-joy, .la-bot-plus.la-on .la-bot-plus__fx-joy { animation: la-bot-plus-joy 1.25s both; }
.la-bot-plus:hover .la-bot-plus__plus, .la-bot-plus.la-on .la-bot-plus__plus { animation: la-bot-plus-plus 1.25s both; }
.la-bot-plus:hover .la-bot-plus__fx-baby, .la-bot-plus.la-on .la-bot-plus__fx-baby { animation: la-bot-plus-baby 1.25s both; }
@keyframes la-bot-plus-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.8% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  17.6% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  32.8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44.8%, 100% { transform: none; }
}
@keyframes la-bot-plus-antenna {
  0%, 8.8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.4% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  25.6% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  32.8%, 100% { transform: none; }
}
@keyframes la-bot-plus-eye {
  0%, 20.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.2%, 27.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.2% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  87.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.6%, 100% { opacity: 1; transform: none; }
}
@keyframes la-bot-plus-joy {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51.2% { opacity: 1; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 0; }
}
@keyframes la-bot-plus-plus {
  0%, 37.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.6% { opacity: 1; transform: scale(.55); animation-timing-function: steps(1, end); }
  46% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  87.2% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.8%, 100% { opacity: 1; transform: none; }
}
@keyframes la-bot-plus-baby {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.4% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.2%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  87.6%, 100% { opacity: 0; transform: scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-bot-plus .la-bot-plus__head, .la-bot-plus .la-bot-plus__antenna, .la-bot-plus .la-bot-plus__eye, .la-bot-plus .la-bot-plus__fx-joy, .la-bot-plus .la-bot-plus__plus, .la-bot-plus .la-bot-plus__fx-baby { animation: none !important; } }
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
        <path d="M2 14h2" />
        <path d="M20 12v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-plus__eye" d="M9 13v2" />
        <path className="la-bot-plus__fx-joy" d="M7.6 14.4 9 12.6l1.4 1.8M13.6 14.4l1.4-1.8 1.4 1.8M8.8 16.6a3 3 0 0 0 4 0" />
      </g>
      <g className="la-bot-plus__plus">
        <path d="M19 16v6" />
        <path d="M22 19h-6" />
      </g>
      <path className="la-bot-plus__fx-baby" fill="currentColor" stroke="none" fillRule="evenodd" d="M17.5 16.6v-1.5a.7.7 0 0 1 1.4 0v1.5H22a1.7 1.7 0 0 1 1.7 1.7v2.9a1.7 1.7 0 0 1-1.7 1.7h-4.6a1.7 1.7 0 0 1-1.7-1.7v-2.9a1.7 1.7 0 0 1 1.7-1.7zM17.2 18.6v2.1h1.4v-2.1zM20.8 18.6v2.1h1.4v-2.1z" />
    </svg>
  )
}

export default BotPlusIcon
