import type { SVGProps } from 'react'

export interface BotCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Job done: the check is drawn back and flicked out bold, and as it lands the robot answers with one slow blink: its
// eyes close to two dots and open again.
const css = `
.la-bot-check:hover .la-bot-check__tick, .la-bot-check.la-on .la-bot-check__tick { animation: la-bot-check-tick 0.85s both; }
.la-bot-check:hover .la-bot-check__eye, .la-bot-check.la-on .la-bot-check__eye { animation: la-bot-check-eye 0.85s both; }
@keyframes la-bot-check-tick {
  0% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.18%, 25.88% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.68; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.82%, 56.47% { stroke-width: 3.2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  96.47%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-check-eye {
  0%, 35.29% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  48.24%, 65.88% { stroke-width: 2.8px; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.94%, 100% { stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-check .la-bot-check__tick, .la-bot-check .la-bot-check__eye { animation: none !important; } }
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
      <path d="M12 8V4H8" />
      <path className="la-bot-check__eye" pathLength={1} d="M15 13v2" />
      <path className="la-bot-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
      <path d="M2 14h2" />
      <path d="M20 13.5V10a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
      <path className="la-bot-check__eye" pathLength={1} d="M9 13v2" />
    </svg>
  )
}

export default BotCheckIcon
