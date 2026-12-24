import type { SVGProps } from 'react'

export interface BotXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crashed: the X lifts off and drops back down, and the robot is knocked out: its eyes shrink away and come back
// as two small crosses while the antenna droops. Then it reboots, eyes open and antenna up.
const css = `
.la-bot-x .la-bot-x__fx-dead-l, .la-bot-x .la-bot-x__fx-dead-r { opacity: 0; }
.la-bot-x .la-bot-x__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-x .la-bot-x__eye, .la-bot-x .la-bot-x__cross { transform-box: fill-box; transform-origin: center; }
.la-bot-x .la-bot-x__fx-dead-l { transform-box: view-box; transform-origin: 9px 14px; }
.la-bot-x .la-bot-x__fx-dead-r { transform-box: view-box; transform-origin: 15px 14px; }
.la-bot-x:hover .la-bot-x__antenna, .la-bot-x.la-on .la-bot-x__antenna { animation: la-bot-x-antenna 0.84s both; }
.la-bot-x:hover .la-bot-x__cross, .la-bot-x.la-on .la-bot-x__cross { animation: la-bot-x-cross 0.84s both; }
.la-bot-x:hover .la-bot-x__eye, .la-bot-x.la-on .la-bot-x__eye { animation: la-bot-x-eye 0.84s both; }
.la-bot-x:hover .la-bot-x__fx-dead-l, .la-bot-x.la-on .la-bot-x__fx-dead-l, .la-bot-x:hover .la-bot-x__fx-dead-r, .la-bot-x.la-on .la-bot-x__fx-dead-r { animation: la-bot-x-dead-l 0.84s both; }
@keyframes la-bot-x-antenna {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.14%, 27.39% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.04%, 64.29% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  91.67%, 100% { transform: none; }
}
@keyframes la-bot-x-cross {
  0%, 4.76% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.86% { transform: translate(-.5px, -2.2px) rotate(-18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.39%, 100% { transform: none; }
}
@keyframes la-bot-x-eye {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  27.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.1% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  38.69% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  76.19% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-bot-x-dead-l {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  36.9% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 63.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  77.39% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  77.97%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-bot-x .la-bot-x__antenna, .la-bot-x .la-bot-x__cross, .la-bot-x .la-bot-x__eye, .la-bot-x .la-bot-x__fx-dead-l, .la-bot-x .la-bot-x__fx-dead-r { animation: none !important; } }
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
      <g>
        <path className="la-bot-x__antenna" d="M12 8V4H8" />
        <path className="la-bot-x__eye" d="M15 13v1.5" />
        <path className="la-bot-x__eye" d="M9 13v2" />
        <path className="la-bot-x__fx-dead-l" strokeWidth={1.6} d="m7.6 12.6 2.8 2.8M10.4 12.6l-2.8 2.8" />
        <path className="la-bot-x__fx-dead-r" strokeWidth={1.6} d="m13.6 12.6 2.8 2.8M16.4 12.6l-2.8 2.8" />
        <path d="M2 14h2" />
        <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8" />
        <g className="la-bot-x__cross">
          <path d="m18 17 4 4" />
          <path d="m22 17-4 4" />
        </g>
      </g>
    </svg>
  )
}

export default BotXIcon
