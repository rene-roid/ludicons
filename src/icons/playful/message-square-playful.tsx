import type { SVGProps } from 'react'

export interface MessageSquarePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Says hi: the message comes in and spells it out, a big H, an i, and an exclamation mark that lands so hard the bubble drops
// with it; then the word pops away and the bubble is blank again.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-playful .la-message-square-playful__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-playful .la-message-square-playful__fx-h { opacity: 0; transform-box: view-box; transform-origin: 8.5px 15px; }
.la-message-square-playful .la-message-square-playful__fx-i { opacity: 0; transform-box: view-box; transform-origin: 14.2px 15px; }
.la-message-square-playful .la-message-square-playful__fx-bang { opacity: 0; transform-box: view-box; transform-origin: 17.8px 15px; }
.la-message-square-playful:hover .la-message-square-playful__bubble, .la-message-square-playful.la-on .la-message-square-playful__bubble { animation: la-message-square-playful-bubble 1.2s both; }
.la-message-square-playful:hover .la-message-square-playful__jolt, .la-message-square-playful.la-on .la-message-square-playful__jolt { animation: la-message-square-playful-jolt 1.2s both; }
.la-message-square-playful:hover .la-message-square-playful__fx-h, .la-message-square-playful.la-on .la-message-square-playful__fx-h { animation: la-message-square-playful-h 1.2s both; }
.la-message-square-playful:hover .la-message-square-playful__fx-i, .la-message-square-playful.la-on .la-message-square-playful__fx-i { animation: la-message-square-playful-i 1.2s both; }
.la-message-square-playful:hover .la-message-square-playful__fx-bang, .la-message-square-playful.la-on .la-message-square-playful__fx-bang { animation: la-message-square-playful-bang 1.2s both; }
@keyframes la-message-square-playful-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-message-square-playful-jolt {
  0%, 39.92% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5%, 100% { transform: none; }
}
@keyframes la-message-square-playful-h {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-message-square-playful-i {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.17%, 78.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  87.58%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-message-square-playful-bang {
  0% { opacity: 0; transform: translateY(-3px) scale(1.25); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translateY(-3px) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 81.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-playful .la-message-square-playful__bubble, .la-message-square-playful .la-message-square-playful__jolt, .la-message-square-playful .la-message-square-playful__fx-h, .la-message-square-playful .la-message-square-playful__fx-i, .la-message-square-playful .la-message-square-playful__fx-bang { animation: none !important; } }
`

export function MessageSquarePlayfulIcon({ size = 24, animate, className, ...props }: MessageSquarePlayfulIconProps) {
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
      className={`la-message-square-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-playful__jolt">
        <g className="la-message-square-playful__bubble">
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          <path className="la-message-square-playful__fx-h" d="M6.4 7v8M6.4 11h4.2M10.6 7v8" />
          <path className="la-message-square-playful__fx-i" d="M14.2 10.8V15M14.2 7h.01" />
          <path className="la-message-square-playful__fx-bang" d="M17.8 7v4M17.8 15h.01" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquarePlayfulIcon
