import type { SVGProps } from 'react'

export interface MessageCirclePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Says hi: the message comes in and spells it out, a big H, an i, and an exclamation mark that lands so hard the bubble drops
// with it; then the word pops away and the bubble is blank again.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-playful .la-message-circle-playful__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-playful .la-message-circle-playful__fx-h { opacity: 0; transform-box: view-box; transform-origin: 8.5px 16px; }
.la-message-circle-playful .la-message-circle-playful__fx-i { opacity: 0; transform-box: view-box; transform-origin: 14.2px 16px; }
.la-message-circle-playful .la-message-circle-playful__fx-bang { opacity: 0; transform-box: view-box; transform-origin: 17.8px 16px; }
.la-message-circle-playful:hover .la-message-circle-playful__bubble, .la-message-circle-playful.la-on .la-message-circle-playful__bubble { animation: la-message-circle-playful-bubble 1.2s both; }
.la-message-circle-playful:hover .la-message-circle-playful__jolt, .la-message-circle-playful.la-on .la-message-circle-playful__jolt { animation: la-message-circle-playful-jolt 1.2s both; }
.la-message-circle-playful:hover .la-message-circle-playful__fx-h, .la-message-circle-playful.la-on .la-message-circle-playful__fx-h { animation: la-message-circle-playful-h 1.2s both; }
.la-message-circle-playful:hover .la-message-circle-playful__fx-i, .la-message-circle-playful.la-on .la-message-circle-playful__fx-i { animation: la-message-circle-playful-i 1.2s both; }
.la-message-circle-playful:hover .la-message-circle-playful__fx-bang, .la-message-circle-playful.la-on .la-message-circle-playful__fx-bang { animation: la-message-circle-playful-bang 1.2s both; }
@keyframes la-message-circle-playful-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-message-circle-playful-jolt {
  0%, 39.92% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5%, 100% { transform: none; }
}
@keyframes la-message-circle-playful-h {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  84.25%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-message-circle-playful-i {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.17%, 78.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.5% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  87.58%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-message-circle-playful-bang {
  0% { opacity: 0; transform: translateY(-3px) scale(1.25); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translateY(-3px) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 81.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  90.92%, 100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-playful .la-message-circle-playful__bubble, .la-message-circle-playful .la-message-circle-playful__jolt, .la-message-circle-playful .la-message-circle-playful__fx-h, .la-message-circle-playful .la-message-circle-playful__fx-i, .la-message-circle-playful .la-message-circle-playful__fx-bang { animation: none !important; } }
`

export function MessageCirclePlayfulIcon({ size = 24, animate, className, ...props }: MessageCirclePlayfulIconProps) {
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
      className={`la-message-circle-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-playful__jolt">
        <g className="la-message-circle-playful__bubble">
          <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
          <path className="la-message-circle-playful__fx-h" d="M6.4 8v8M6.4 12h4.2M10.6 8v8" />
          <path className="la-message-circle-playful__fx-i" d="M14.2 11.8V16M14.2 8h.01" />
          <path className="la-message-circle-playful__fx-bang" d="M17.8 8v4M17.8 16h.01" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCirclePlayfulIcon
