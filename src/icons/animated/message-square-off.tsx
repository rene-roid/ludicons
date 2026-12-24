import type { SVGProps } from 'react'

export interface MessageSquareOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the slash pulls out, the bubble heals and starts to say hi, like message-square, an H, an i, but the slash strikes through it
// and shuts it up in the middle of the word.
// A whole bubble stands in for the cut one while it talks.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-off .la-message-square-off__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-off .la-message-square-off__fx-whole { opacity: 0; }
.la-message-square-off .la-message-square-off__fx-h { opacity: 0; transform-box: view-box; transform-origin: 8.5px 15px; }
.la-message-square-off .la-message-square-off__fx-i { opacity: 0; transform-box: view-box; transform-origin: 14.2px 15px; }
.la-message-square-off:hover .la-message-square-off__jolt, .la-message-square-off.la-on .la-message-square-off__jolt { animation: la-message-square-off-jolt 1.15s both; }
.la-message-square-off:hover .la-message-square-off__bubble, .la-message-square-off.la-on .la-message-square-off__bubble { animation: la-message-square-off-bubble 1.15s both; }
.la-message-square-off:hover .la-message-square-off__cut, .la-message-square-off.la-on .la-message-square-off__cut { animation: la-message-square-off-cut 1.15s both; }
.la-message-square-off:hover .la-message-square-off__fx-whole, .la-message-square-off.la-on .la-message-square-off__fx-whole { animation: la-message-square-off-whole 1.15s both; }
.la-message-square-off:hover .la-message-square-off__fx-h, .la-message-square-off.la-on .la-message-square-off__fx-h { animation: la-message-square-off-h 1.15s both; }
.la-message-square-off:hover .la-message-square-off__fx-i, .la-message-square-off.la-on .la-message-square-off__fx-i { animation: la-message-square-off-i 1.15s both; }
.la-message-square-off:hover .la-message-square-off__slash, .la-message-square-off.la-on .la-message-square-off__slash { animation: la-message-square-off-slash 1.15s both; }
@keyframes la-message-square-off-jolt {
  0%, 69.48% { transform: none; animation-timing-function: steps(1, end); }
  69.57% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.09%, 100% { transform: none; }
}
@keyframes la-message-square-off-bubble {
  0%, 11.3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.17%, 100% { transform: none; }
}
@keyframes la-message-square-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; animation-timing-function: steps(1, end); }
  67.83%, 100% { opacity: 1; }
}
@keyframes la-message-square-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  67.83%, 100% { opacity: 0; }
}
@keyframes la-message-square-off-h {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.43%, 64.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64.78%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-square-off-i {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  35.65% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.09%, 67.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  67.39%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-square-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  11.39% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  69.57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-off .la-message-square-off__jolt, .la-message-square-off .la-message-square-off__bubble, .la-message-square-off .la-message-square-off__cut, .la-message-square-off .la-message-square-off__fx-whole, .la-message-square-off .la-message-square-off__fx-h, .la-message-square-off .la-message-square-off__fx-i, .la-message-square-off .la-message-square-off__slash { animation: none !important; } }
`

export function MessageSquareOffIcon({ size = 24, animate, className, ...props }: MessageSquareOffIconProps) {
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
      className={`la-message-square-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-off__jolt">
        <g className="la-message-square-off__cut">
          <path d="M19 19H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 1.184-1.826" />
          <path d="M8.656 3H20a2 2 0 0 1 2 2v11.344" />
        </g>
        <g className="la-message-square-off__bubble">
          <path className="la-message-square-off__fx-whole" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.7.7 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          <path className="la-message-square-off__fx-h" d="M6.4 7v8M6.4 11h4.2M10.6 7v8" />
          <path className="la-message-square-off__fx-i" d="M14.2 10.8V15M14.2 7h.01" />
        </g>
        <path className="la-message-square-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MessageSquareOffIcon
