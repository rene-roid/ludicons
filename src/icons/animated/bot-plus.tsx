import type { SVGProps } from 'react'

export interface BotPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is wound back and given a quarter turn, like something being screwed on, and the robot looks
// down at it. A plus is the same after a quarter turn, so it lands on itself.
const css = `
.la-bot-plus .la-bot-plus__plus { transform-box: view-box; transform-origin: 19px 19px; }
.la-bot-plus:hover .la-bot-plus__plus, .la-bot-plus.la-on .la-bot-plus__plus { animation: la-bot-plus-plus 0.75s both; }
.la-bot-plus:hover .la-bot-plus__eye, .la-bot-plus.la-on .la-bot-plus__eye { animation: la-bot-plus-eye 0.75s both; }
@keyframes la-bot-plus-plus {
  0%, 5.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.99% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  60.67%, 100% { transform: none; }
}
@keyframes la-bot-plus-eye {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  27.99%, 61.33% { transform: translate(1.8px, 1.4px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-plus .la-bot-plus__plus, .la-bot-plus .la-bot-plus__eye { animation: none !important; } }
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
      <g>
        <path d="M12 8V4H8" />
        <path className="la-bot-plus__eye" d="M15 13v2" />
        <path d="M2 14h2" />
        <path d="M20 12v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6" />
        <path className="la-bot-plus__eye" d="M9 13v2" />
      </g>
      <g className="la-bot-plus__plus">
        <path d="M19 16v6" />
        <path d="M22 19h-6" />
      </g>
    </svg>
  )
}

export default BotPlusIcon
