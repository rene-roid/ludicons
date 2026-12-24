import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BotMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something is taken away: the minus is pressed down like a button and the antenna sinks into the head until it
// is gone; the robot looks up for it, and it comes back out as the button is let go.
const css = `
.la-bot-minus .la-bot-minus__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-minus:hover .la-bot-minus__antenna, .la-bot-minus.la-on .la-bot-minus__antenna { animation: la-bot-minus-antenna 0.78s both; }
.la-bot-minus:hover .la-bot-minus__eye, .la-bot-minus.la-on .la-bot-minus__eye { animation: la-bot-minus-eye 0.78s both; }
.la-bot-minus:hover .la-bot-minus__minus, .la-bot-minus.la-on .la-bot-minus__minus { animation: la-bot-minus-minus 0.78s both; }
@keyframes la-bot-minus-antenna {
  0%, 28.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.72%, 61.54% { transform: translateY(4.2px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  89.74%, 100% { transform: none; }
}
@keyframes la-bot-minus-eye {
  0%, 41.03% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  56.42%, 65.38% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  91.03%, 100% { transform: none; }
}
@keyframes la-bot-minus-minus {
  0%, 5.12% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.66% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.2%, 58.97% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  83.34%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-minus .la-bot-minus__antenna, .la-bot-minus .la-bot-minus__eye, .la-bot-minus .la-bot-minus__minus { animation: none !important; } }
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
      <g>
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
