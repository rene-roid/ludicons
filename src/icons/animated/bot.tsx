import type { SVGProps } from 'react'

export interface BotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it cocks its head to one side with a servo jerk, the bent antenna whipping
// after it, blinks, and straightens up. Friend recognised: its eyes light up in a smile and the antenna beeps a
// hello, two waves rolling off its tip.
const css = `
.la-bot .la-bot__fx-joy, .la-bot .la-bot__fx-wave-1, .la-bot .la-bot__fx-wave-2 { opacity: 0; }
.la-bot .la-bot__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot .la-bot__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot .la-bot__eye { transform-box: fill-box; transform-origin: center; }
.la-bot:hover .la-bot__head, .la-bot.la-on .la-bot__head { animation: la-bot-head 1.25s both; }
.la-bot:hover .la-bot__antenna, .la-bot.la-on .la-bot__antenna { animation: la-bot-antenna 1.25s both; }
.la-bot:hover .la-bot__hop, .la-bot.la-on .la-bot__hop { animation: la-bot-hop 1.25s both; }
.la-bot:hover .la-bot__eye, .la-bot.la-on .la-bot__eye { animation: la-bot-eye 1.25s both; }
.la-bot:hover .la-bot__fx-joy, .la-bot.la-on .la-bot__fx-joy { animation: la-bot-joy 1.25s both; }
.la-bot:hover .la-bot__fx-wave-1, .la-bot.la-on .la-bot__fx-wave-1 { animation: la-bot-wave-1 1.25s both; }
.la-bot:hover .la-bot__fx-wave-2, .la-bot.la-on .la-bot__fx-wave-2 { animation: la-bot-wave-2 1.25s both; }
@keyframes la-bot-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.8% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  17.6% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  32.8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44.8%, 100% { transform: none; }
}
@keyframes la-bot-antenna {
  0%, 8.8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.4% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  25.6% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  32.8%, 100% { transform: none; }
}
@keyframes la-bot-hop {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.4% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.6%, 100% { transform: none; }
}
@keyframes la-bot-eye {
  0%, 20.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.2%, 27.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  48% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  87.2% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.6%, 100% { opacity: 1; transform: none; }
}
@keyframes la-bot-joy {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 0; }
}
@keyframes la-bot-wave-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51.2% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-bot-wave-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  59.2% { opacity: 1; animation-timing-function: steps(1, end); }
  84.8%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bot .la-bot__head, .la-bot .la-bot__antenna, .la-bot .la-bot__hop, .la-bot .la-bot__eye, .la-bot .la-bot__fx-joy, .la-bot .la-bot__fx-wave-1, .la-bot .la-bot__fx-wave-2 { animation: none !important; } }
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
      <g className="la-bot__hop">
        <g className="la-bot__head">
          <path className="la-bot__antenna" d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path className="la-bot__eye" d="M15 13v2" />
          <path className="la-bot__eye" d="M9 13v2" />
          <path className="la-bot__fx-joy" d="M7.6 14.4 9 12.6l1.4 1.8M13.6 14.4l1.4-1.8 1.4 1.8M9.6 16.6a3.4 3.4 0 0 0 4.8 0" />
        </g>
        <path className="la-bot__fx-wave-1" d="M5.2 2.3a3 3 0 0 0 0 3.4" />
        <path className="la-bot__fx-wave-2" d="M2.2 1.8a5.6 5.6 0 0 0 0 4.4" />
      </g>
    </svg>
  )
}

export default BotIcon
