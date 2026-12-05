import type { SVGProps } from 'react'

export interface BotOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut down: the slash pulls back up into its corner and the cuts heal as it clears them (__fx patches give back the
// head's corner and top, the antenna and the right eye); the robot leans away to cock its head like the other
// bots, but the slash slices back down just as it swings through upright and it stops dead, cut again: its eye
// squeezes shut and the whole sign is held squashed under the blow, shivering, before it lets go and wakes.
const css = `
.la-bot-off__thud { transform-box: view-box; transform-origin: 12px 22px; }
.la-bot-off__head { transform-box: view-box; transform-origin: 12px 14px; }
.la-bot-off__antenna { transform-box: view-box; transform-origin: 12px 8px; }
.la-bot-off__eye { transform-box: fill-box; transform-origin: center; }
.la-bot-off__fx-side, .la-bot-off__fx-eye, .la-bot-off__fx-top, .la-bot-off__fx-flag { opacity: 0; }
.la-bot-off:hover .la-bot-off__thud, .la-bot-off.la-on .la-bot-off__thud { animation: la-bot-off-thud 1.1s both; }
.la-bot-off:hover .la-bot-off__head, .la-bot-off.la-on .la-bot-off__head { animation: la-bot-off-lean 1.1s both; }
.la-bot-off:hover .la-bot-off__antenna, .la-bot-off.la-on .la-bot-off__antenna { animation: la-bot-off-lag 1.1s both; }
.la-bot-off:hover .la-bot-off__eye, .la-bot-off.la-on .la-bot-off__eye { animation: la-bot-off-off 1.1s both; }
.la-bot-off:hover .la-bot-off__fx-side, .la-bot-off.la-on .la-bot-off__fx-side { animation: la-bot-off-side 1.1s steps(1, end) both; }
.la-bot-off:hover .la-bot-off__fx-eye, .la-bot-off.la-on .la-bot-off__fx-eye { animation: la-bot-off-heal-eye 1.1s steps(1, end) both; }
.la-bot-off:hover .la-bot-off__fx-top, .la-bot-off.la-on .la-bot-off__fx-top { animation: la-bot-off-top 1.1s steps(1, end) both; }
.la-bot-off:hover .la-bot-off__fx-flag, .la-bot-off.la-on .la-bot-off__fx-flag { animation: la-bot-off-flag 1.1s steps(1, end) both; }
.la-bot-off:hover .la-bot-off__slash, .la-bot-off.la-on .la-bot-off__slash { animation: la-bot-off-slash 1.1s both; }
@keyframes la-bot-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  12%, 30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.5%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bot-off-side {
  0% { opacity: 0; }
  3% { opacity: 1; }
  34.3%, 100% { opacity: 0; }
}
@keyframes la-bot-off-heal-eye {
  0% { opacity: 0; }
  5.5% { opacity: 1; }
  33.6%, 100% { opacity: 0; }
}
@keyframes la-bot-off-top {
  0% { opacity: 0; }
  8.5% { opacity: 1; }
  32.6%, 100% { opacity: 0; }
}
@keyframes la-bot-off-flag {
  0% { opacity: 0; }
  10.5% { opacity: 1; }
  31.6%, 100% { opacity: 0; }
}
@keyframes la-bot-off-lean {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  26% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  34.5%, 100% { transform: none; }
}
@keyframes la-bot-off-lag {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  27% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  34.5%, 100% { transform: none; }
}
@keyframes la-bot-off-off {
  0%, 34.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 72% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-bot-off-thud {
  0%, 34.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: scale(1.05, .87); animation-timing-function: ease-in-out; }
  42% { transform: scale(1.04, .89); animation-timing-function: ease-in-out; }
  46% { transform: scale(1.05, .87); animation-timing-function: ease-in-out; }
  50% { transform: scale(1.04, .885); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bot-off .la-bot-off__thud, .la-bot-off .la-bot-off__head, .la-bot-off .la-bot-off__antenna, .la-bot-off .la-bot-off__eye, .la-bot-off .la-bot-off__fx-side, .la-bot-off .la-bot-off__fx-eye, .la-bot-off .la-bot-off__fx-top, .la-bot-off .la-bot-off__fx-flag, .la-bot-off .la-bot-off__slash { animation: none !important; } }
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
      <g className="la-bot-off__thud">
        <g className="la-bot-off__head">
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
