import type { SVGProps } from 'react'

export interface BotOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power cut: the slash pulls back into its corner and the robot wakes up and blinks; the slash strikes through
// it, and it shuts down on the spot: eyes flat, antenna hanging. Then the emergency light in its one good eye
// comes back on.
const css = `
.la-bot-off .la-bot-off__fx-top, .la-bot-off .la-bot-off__fx-flag, .la-bot-off .la-bot-off__fx-side, .la-bot-off .la-bot-off__fx-eye { opacity: 0; }
.la-bot-off .la-bot-off__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-off .la-bot-off__fx-eye { transform-box: fill-box; transform-origin: center; }
.la-bot-off .la-bot-off__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-off:hover .la-bot-off__antenna, .la-bot-off.la-on .la-bot-off__antenna { animation: la-bot-off-antenna 1s both; }
.la-bot-off:hover .la-bot-off__hop, .la-bot-off.la-on .la-bot-off__hop { animation: la-bot-off-hop 1s both; }
.la-bot-off:hover .la-bot-off__slash, .la-bot-off.la-on .la-bot-off__slash { animation: la-bot-off-slash 1s both; }
.la-bot-off:hover .la-bot-off__fx-side, .la-bot-off.la-on .la-bot-off__fx-side { animation: la-bot-off-side 1s both; }
.la-bot-off:hover .la-bot-off__fx-eye, .la-bot-off.la-on .la-bot-off__fx-eye { animation: la-bot-off-fx-eye 1s both; }
.la-bot-off:hover .la-bot-off__fx-top, .la-bot-off.la-on .la-bot-off__fx-top { animation: la-bot-off-top 1s both; }
.la-bot-off:hover .la-bot-off__fx-flag, .la-bot-off.la-on .la-bot-off__fx-flag { animation: la-bot-off-flag 1s both; }
.la-bot-off:hover .la-bot-off__eye, .la-bot-off.la-on .la-bot-off__eye { animation: la-bot-off-eye 1s both; }
@keyframes la-bot-off-antenna {
  0%, 4.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 47.2% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.68%, 73.6% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  95.2%, 100% { transform: none; }
}
@keyframes la-bot-off-hop {
  0%, 48.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.96% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.88%, 100% { transform: none; }
}
@keyframes la-bot-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  10.56% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  39.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.64%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-off-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.32% { opacity: 1; animation-timing-function: steps(1, end); }
  47.97%, 100% { opacity: 0; }
}
@keyframes la-bot-off-fx-eye {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.95%, 24.96% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.84%, 32.64% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  47.01%, 100% { opacity: 0; transform: none; }
}
@keyframes la-bot-off-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.68% { opacity: 1; animation-timing-function: steps(1, end); }
  45.47%, 100% { opacity: 0; }
}
@keyframes la-bot-off-flag {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.83% { opacity: 1; animation-timing-function: steps(1, end); }
  44.51%, 100% { opacity: 0; }
}
@keyframes la-bot-off-eye {
  0%, 24.96% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.84%, 32.64% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.52%, 47.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 76.96% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-off .la-bot-off__antenna, .la-bot-off .la-bot-off__hop, .la-bot-off .la-bot-off__slash, .la-bot-off .la-bot-off__fx-side, .la-bot-off .la-bot-off__fx-eye, .la-bot-off .la-bot-off__fx-top, .la-bot-off .la-bot-off__fx-flag, .la-bot-off .la-bot-off__eye { animation: none !important; } }
`

export function BotOffIcon({ size = 24, animate, className, ...props }: BotOffIconProps) {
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
      className={`la-bot-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bot-off__hop">
        <g>
          <g className="la-bot-off__antenna">
            <path d="M9.67 4H12v2.33" />
            <path className="la-bot-off__fx-top" d="M12 6.33V8" />
            <path className="la-bot-off__fx-flag" d="M8 4h1.67" />
          </g>
          <path d="M13.67 8H18a2 2 0 0 1 2 2v4.33" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586" />
          <path className="la-bot-off__eye" d="M9 13v2" />
          <path className="la-bot-off__fx-top" d="M8 8h5.67" />
          <path className="la-bot-off__fx-side" d="M20 14.33V18a2 2 0 0 1-.586 1.414" />
          <path className="la-bot-off__fx-eye" d="M15 13v2" />
        </g>
        <path className="la-bot-off__slash" pathLength={1} d="M22 22 2 2" />
      </g>
    </svg>
  )
}

export default BotOffIcon
