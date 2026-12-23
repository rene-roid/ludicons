import { type SVGProps, useId } from 'react'

export interface BotMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Curious robot (shared by the bots): it cocks its head to one side with a servo jerk, the bent antenna whipping
// after it, blinks, and straightens up. Something is taken away: the minus is pressed down like a button and the
// antenna sinks into the head until it is gone; the robot rolls its eyes up to look for it, and it pops back out as
// the button is let go.
const css = `
.la-bot-minus .la-bot-minus__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-minus .la-bot-minus__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-minus .la-bot-minus__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-minus:hover .la-bot-minus__head, .la-bot-minus.la-on .la-bot-minus__head { animation: la-bot-minus-cock 1.25s both; }
.la-bot-minus:hover .la-bot-minus__antenna, .la-bot-minus.la-on .la-bot-minus__antenna { animation: la-bot-minus-sink 1.25s both; }
.la-bot-minus:hover .la-bot-minus__eye, .la-bot-minus.la-on .la-bot-minus__eye { animation: la-bot-minus-look 1.25s both; }
.la-bot-minus:hover .la-bot-minus__minus, .la-bot-minus.la-on .la-bot-minus__minus { animation: la-bot-minus-press 1.25s both; }
@keyframes la-bot-minus-cock {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  8.8% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  17.6% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  32.8% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44.8%, 100% { transform: none; }
}
@keyframes la-bot-minus-sink {
  0%, 8.8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.4% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  25.6% { transform: rotate(-10deg); animation-timing-function: ease-in-out; }
  32.8%, 53.6% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.2%, 78.4% { transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.8%, 100% { transform: none; }
}
@keyframes la-bot-minus-look {
  0%, 20.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.2%, 27.2% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6%, 63.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 80% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@keyframes la-bot-minus-press {
  0%, 41.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6%, 76.8% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-minus .la-bot-minus__head, .la-bot-minus .la-bot-minus__antenna, .la-bot-minus .la-bot-minus__eye, .la-bot-minus .la-bot-minus__minus { animation: none !important; } }
`

export function BotMinusIcon({ size = 24, animate, className, ...props }: BotMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-bot-minus-slot-${uid}`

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
      <defs>
        <clipPath id={slotId}>
          <rect x="0" y="-4" width="24" height="12" />
        </clipPath>
      </defs>
      <g className="la-bot-minus__head">
        <g clipPath={`url(#${slotId})`}>
          <path className="la-bot-minus__antenna" d="M12 8V4H8" />
        </g>
        <path className="la-bot-minus__eye" d="M15 13v2" />
        <path d="M2 14h2" />
        <path d="M20 15v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-minus__eye" d="M9 13v2" />
        <path className="la-bot-minus__minus" d="M22 19h-6" />
      </g>
    </svg>
  )
}

export default BotMinusIcon
